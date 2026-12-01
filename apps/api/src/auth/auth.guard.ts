import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import type { AuthenticatedRequest } from '../common/current-user.decorator';
import { SESSION_COOKIE, SessionService } from './session.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly sessions: SessionService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const cookies = request.cookies as Record<string, string | undefined> | undefined;
    const user = await this.sessions.resolve(cookies?.[SESSION_COOKIE]);

    if (!user) throw new UnauthorizedException('Sign in to continue');

    request.user = user;
    return true;
  }
}
