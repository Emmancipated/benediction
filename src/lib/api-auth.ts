/**
 * Optional user context for API routes.
 * When NextAuth is added, replace with getServerSession() and require auth where needed.
 */
export function getOptionalUserId(headers: Headers): string | null {
  return headers.get("x-user-id") || process.env.DEMO_USER_ID || null;
}
