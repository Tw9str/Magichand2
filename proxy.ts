import { NextResponse, type NextRequest } from 'next/server';
import { jwtVerify } from 'jose';
import { defaultLocale, locales } from '@/lib/locales';

// Keep in sync with SESSION_COOKIE in lib/auth.ts (not imported to keep the
// proxy bundle free of Node-only modules).
const SESSION_COOKIE = 'admin_session';

// Optimistic gate for /admin routes. Every admin page and Server Action
// still verifies the session itself via requireAdmin().
async function adminGate(request: NextRequest): Promise<NextResponse> {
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

  return NextResponse.redirect(new URL('/admin/login', request.url));
}

function hasLocalePrefix(pathname: string): boolean {
  return locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return adminGate(request);
  }

  // The default locale is served without a prefix, so redirect any explicit
  // /nl(/...) URLs to their canonical unprefixed form.
  const defaultPrefix = `/${defaultLocale}`;
  if (pathname === defaultPrefix || pathname.startsWith(`${defaultPrefix}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultPrefix.length) || '/';
    return NextResponse.redirect(url);
  }

  // Non-default locales (/en, /en/...) are served as-is.
  if (hasLocalePrefix(pathname)) {
    return NextResponse.next();
  }

  // Everything else is the default locale: rewrite to its segment internally
  // while keeping the URL unprefixed.
  const url = request.nextUrl.clone();
  url.pathname = `${defaultPrefix}${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    // Run on every route except Next internals and files with an extension
    // (static assets, sitemap.xml, robots.txt, favicon, etc.).
    '/((?!_next/static|_next/image|.*\\.).*)',
  ],
};
