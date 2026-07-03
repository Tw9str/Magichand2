import { NextResponse, type NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

// Keep in sync with SESSION_COOKIE in lib/auth.ts (not imported to keep the
// proxy bundle free of Node-only modules).
const SESSION_COOKIE = 'admin_session';

// Optimistic gate for /admin routes. Every admin page and Server Action
// still verifies the session itself via requireAdmin().
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === '/admin/login') {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const secret = process.env.AUTH_SECRET;

  if (token && secret) {
    try {
      const { payload } = await jwtVerify(
        token,
        new TextEncoder().encode(secret),
      );
      if (payload.role === 'admin') {
        return NextResponse.next();
      }
    } catch {
      // fall through to redirect
    }
  }

  const loginUrl = new URL('/admin/login', request.url);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/admin/:path*'],
};
