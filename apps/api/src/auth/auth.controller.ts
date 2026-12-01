import { Body, Controller, HttpCode, HttpStatus, Post, Res } from '@nestjs/common';
import {
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiTags,
  ApiTooManyRequestsResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import {
  loginSchema,
  registerSchema,
  type LoginInput,
  type RegisterInput,
  type UserDto,
} from '@prosthesis/shared';
import type { Response } from 'express';
import { ApiZodBody } from '../common/swagger';
import { ZodValidationPipe } from '../common/zod-validation.pipe';
import { toUserDto } from '../users/user.schema';
import { AuthRateLimited } from './auth-rate-limit';
import { AuthService } from './auth.service';
import { SessionService } from './session.service';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly sessions: SessionService,
  ) {}

  @Post('register')
  @AuthRateLimited()
  @ApiZodBody(registerSchema)
  @ApiCreatedResponse({ description: 'Account created; the session cookie is set.' })
  @ApiConflictResponse({ description: 'The email is already registered.' })
  @ApiTooManyRequestsResponse({ description: 'Too many attempts from this client.' })
  async register(
    @Body(new ZodValidationPipe(registerSchema)) body: RegisterInput,
    @Res({ passthrough: true }) response: Response,
  ): Promise<UserDto> {
    const user = await this.auth.register(body);
    await this.sessions.issue(response, user);
    return toUserDto(user);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @AuthRateLimited()
  @ApiZodBody(loginSchema)
  @ApiOkResponse({ description: 'Signed in; the session cookie is set.' })
  @ApiUnauthorizedResponse({ description: 'Invalid email or password.' })
  @ApiTooManyRequestsResponse({ description: 'Too many attempts from this client.' })
  async login(
    @Body(new ZodValidationPipe(loginSchema)) body: LoginInput,
    @Res({ passthrough: true }) response: Response,
  ): Promise<UserDto> {
    const user = await this.auth.login(body);
    await this.sessions.issue(response, user);
    return toUserDto(user);
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'The session cookie is cleared.' })
  logout(@Res({ passthrough: true }) response: Response): void {
    this.sessions.clear(response);
  }
}
