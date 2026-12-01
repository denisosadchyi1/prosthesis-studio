import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { ChangePasswordInput, LoginInput, RegisterInput } from '@prosthesis/shared';
import { compare, hash } from 'bcryptjs';
import { APP_CONFIG, type AppConfig } from '../config/app-config';
import type { UserRecord } from '../users/user.schema';
import { UsersService } from '../users/users.service';

const DUPLICATE_KEY = 11000;

@Injectable()
export class AuthService {
  private dummyHash?: Promise<string>;

  constructor(
    private readonly users: UsersService,
    @Inject(APP_CONFIG) private readonly config: AppConfig,
  ) {}

  async register(input: RegisterInput): Promise<UserRecord> {
    if (await this.users.emailExists(input.email)) throw this.emailTaken();

    const { password, ...profile } = input;
    try {
      return await this.users.create({ ...profile, passwordHash: await this.hash(password) });
    } catch (error) {
      // The unique index is the real guarantee; the check above only gives a fast answer.
      if ((error as { code?: number }).code === DUPLICATE_KEY) throw this.emailTaken();
      throw error;
    }
  }

  async login(input: LoginInput): Promise<UserRecord> {
    const user = await this.users.findByEmail(input.email);
    // Compare against a dummy hash for unknown emails so response time does not reveal accounts.
    const matches = await compare(
      input.password,
      user?.passwordHash ?? (await this.getDummyHash()),
    );

    if (!user || !matches) throw new UnauthorizedException('Invalid email or password');
    return user;
  }

  /** Verifies the current password, stores the new one and revokes every existing session. */
  async changePassword(userId: string, input: ChangePasswordInput): Promise<UserRecord> {
    const user = await this.users.findById(userId);
    if (!user) throw new UnauthorizedException('Sign in to continue');

    if (!(await compare(input.currentPassword, user.passwordHash))) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'Current password is incorrect',
        issues: [{ path: 'currentPassword', message: 'Current password is incorrect' }],
      });
    }

    const updated = await this.users.replacePassword(userId, await this.hash(input.newPassword));
    if (!updated) throw new UnauthorizedException('Sign in to continue');
    return updated;
  }

  private hash(password: string): Promise<string> {
    return hash(password, this.config.bcryptRounds);
  }

  private getDummyHash(): Promise<string> {
    this.dummyHash ??= this.hash('timing-equalisation-placeholder');
    return this.dummyHash;
  }

  private emailTaken(): ConflictException {
    return new ConflictException('An account with this email already exists');
  }
}
