import { Controller, Body, Post, Res, UseFilters } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignUpDto } from './dto/signUp.dto';
import { LoginDto } from './dto/login.dto';
import { Response } from 'express';
import { MongoExceptionFilter } from '../middlewares/error.middleware';
@Controller('api/auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('/sign-up')
  @UseFilters(MongoExceptionFilter)
  async signUp(@Body() signUpDto: SignUpDto, @Res() res: Response) {
    const user = await this.authService.signUp(signUpDto);

    res.json({ message: 'Sign-up successful', ...user });
  }

  @Post('/login')
  async login(@Body() loginDto: LoginDto, @Res() res: Response) {
    const user = await this.authService.login(loginDto);

    res.json({ message: 'Login successful', ...user });
  }
}
