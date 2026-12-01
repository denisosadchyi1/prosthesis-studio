import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';
import type { UserRecord } from '../users/user.schema';

export interface AuthenticatedRequest extends Request {
  user: UserRecord;
}

/** The user the AuthGuard resolved from the session cookie. */
export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): UserRecord =>
    context.switchToHttp().getRequest<AuthenticatedRequest>().user,
);
