/** Only allow same-origin paths as post-login redirects. */
export function safeNextPath(next: string | null, fallback = '/designs'): string {
  if (!next || !next.startsWith('/') || next.startsWith('//')) return fallback;
  return next;
}
