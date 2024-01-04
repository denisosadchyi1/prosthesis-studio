/* eslint-disable prettier/prettier */
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schema/user.schema';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { SignUpDto } from './dto/signUp.dto';
import { LoginDto } from './dto/login.dto';
import { v4 as uuidv4 } from 'uuid';

export interface AuthResponse {
  email: string;
  lastName: string;
  firstName: string;
  token: string;
  userId: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
    private readonly jwtService: JwtService,
  ) {}

  async signUp(signUpDto: SignUpDto): Promise<AuthResponse> {
    const { email, lastName, firstName, password } = signUpDto;

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuidv4();

    const user = await this.userModel.create({
      email,
      lastName,
      firstName,
      userId,
      password: hashedPassword,
    });

    const token = this.jwtService.sign({ id: user._id });

    return {
      token,
      email,
      userId: user._id.toString(),
      lastName,
      firstName,
    };
  }

  async login(loginDto: LoginDto): Promise<AuthResponse> {
    const { email, password } = loginDto;

    const user = await this.userModel.findOne({ email });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const passwordIsMatched = await bcrypt.compare(password, user.password);

    if (!passwordIsMatched) {
      throw new UnauthorizedException('Invalid password');
    }

    const token = this.jwtService.sign({ id: user._id });

    return {
      token,
      email: user.email,
      lastName: user.lastName,
      userId: user._id.toString(),
      firstName: user.firstName,
    };
  }
}
