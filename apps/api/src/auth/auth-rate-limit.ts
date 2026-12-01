import { ExecutionContext, SetMetadata } from '@nestjs/common';

const AUTH_RATE_LIMITED = 'auth:rate-limited';

/** Opts a route into the stricter "auth" throttler (credential guessing protection). */
export const AuthRateLimited = () => SetMetadata(AUTH_RATE_LIMITED, true);

export function isAuthRateLimited(context: ExecutionContext): boolean {
  return Reflect.getMetadata(AUTH_RATE_LIMITED, context.getHandler()) === true;
}
