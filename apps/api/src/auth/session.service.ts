import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { CookieOptions, Response } from 'express';
import { APP_CONFIG, type AppConfig } from '../config/app-config';
import type { UserRecord } from '../users/user.schema';
import { UsersService } from '../users/users.service';

export const SESSION_COOKIE = 'pc_session';

interface SessionPayload {
  sub: string;
  ver: number;
}

/** Issues and resolves the session: a signed JWT carried in an httpOnly cookie. */
@Injectable()
export class SessionService {
  constructor(
    private readonly jwt: JwtService,
    private readonly users: UsersService,
    @Inject(APP_CONFIG) private readonly config: AppConfig,
  ) {}

  async issue(response: Response, user: UserRecord): Promise<void> {
    const payload: SessionPayload = { sub: user._id.toString(), ver: user.sessionVersion };
    const token = await this.jwt.signAsync(payload);
    response.cookie(SESSION_COOKIE, token, {
      ...this.cookieOptions(),
      maxAge: this.config.jwt.ttlSeconds * 1000,
    });
  }

  clear(response: Response): void {
    response.clearCookie(SESSION_COOKIE, this.cookieOptions());
  }

  /** Returns the user behind a token, or null if the token is invalid, expired or revoked. */
  async resolve(token: string | undefined): Promise<UserRecord | null> {
    if (!token) return null;

    let payload: SessionPayload;
    try {
      payload = await this.jwt.verifyAsync<SessionPayload>(token);
    } catch {
      return null;
    }

    const user = await this.users.findById(payload.sub);
    if (!user || user.sessionVersion !== payload.ver) return null;
    return user;
  }

  private cookieOptions(): CookieOptions {
    return {
      httpOnly: true,
      sameSite: 'lax',
      secure: this.config.cookie.secure,
      path: '/',
    };
  }
}
