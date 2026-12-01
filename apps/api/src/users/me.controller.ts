import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Patch,
  Put,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ApiCookieAuth, ApiNoContentResponse, ApiTags } from '@nestjs/swagger';
import {
  changePasswordSchema,
  updateProfileSchema,
  type ChangePasswordInput,
  type UpdateProfileInput,
  type UserDto,
} from '@prosthesis/shared';
import type { Response } from 'express';
import { AuthGuard } from '../auth/auth.guard';
import { AuthService } from '../auth/auth.service';
import { SESSION_COOKIE, SessionService } from '../auth/session.service';
import { CurrentUser } from '../common/current-user.decorator';
import { ApiZodBody } from '../common/swagger';
import { ZodValidationPipe } from '../common/zod-validation.pipe';
import { DesignsService } from '../designs/designs.service';
import { toUserDto, type UserRecord } from './user.schema';
import { UsersService } from './users.service';

@ApiTags('account')
@ApiCookieAuth(SESSION_COOKIE)
@UseGuards(AuthGuard)
@Controller('me')
export class MeController {
  constructor(
    private readonly users: UsersService,
    private readonly auth: AuthService,
    private readonly sessions: SessionService,
    private readonly designs: DesignsService,
  ) {}

  @Get()
  get(@CurrentUser() user: UserRecord): UserDto {
    return toUserDto(user);
  }

  @Patch()
  @ApiZodBody(updateProfileSchema)
  async update(
    @CurrentUser() user: UserRecord,
    @Body(new ZodValidationPipe(updateProfileSchema)) body: UpdateProfileInput,
  ): Promise<UserDto> {
    const updated = await this.users.updateProfile(user._id.toString(), body);
    if (!updated) throw new NotFoundException('Account not found');
    return toUserDto(updated);
  }

  @Put('password')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiZodBody(changePasswordSchema)
  @ApiNoContentResponse({ description: 'Password changed; other sessions are signed out.' })
  async changePassword(
    @CurrentUser() user: UserRecord,
    @Body(new ZodValidationPipe(changePasswordSchema)) body: ChangePasswordInput,
    @Res({ passthrough: true }) response: Response,
  ): Promise<void> {
    const updated = await this.auth.changePassword(user._id.toString(), body);
    // Keep the current browser signed in with a token for the new session version.
    await this.sessions.issue(response, updated);
  }

  @Delete()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'Account, designs and thumbnails are deleted.' })
  async remove(
    @CurrentUser() user: UserRecord,
    @Res({ passthrough: true }) response: Response,
  ): Promise<void> {
    const userId = user._id.toString();
    await this.designs.removeAllForOwner(userId);
    await this.users.delete(userId);
    this.sessions.clear(response);
  }
}
