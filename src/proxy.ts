import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Next.js Proxy (formerly Middleware) — runs before every request.
 *
 * Handles:
 *  1. www → non-www canonical redirect (301)
 *     e.g. www.gasflowmeter.net/any/path → gasflowmeter.net/any/path
 *
 * Note: HTTPS enforcement is handled by Hostinger at the server/CDN level.
 * The 301 page redirects are handled by next.config.ts `redirects()`.
 */
export function proxy(request: NextRequest) {
  const host = request.headers.get('host') || '';

  // Strip www and redirect permanently
  if (host.startsWith('www.')) {
    // Build a clean public URL. The cloned URL carries the Node server's internal
    // port (3000), which must not leak into the redirect.
    const url = request.nextUrl.clone();
    url.protocol = 'https:';
    url.hostname = host.slice(4).split(':')[0]; // remove "www." and any port
    url.port = '';
    return NextResponse.redirect(url, { status: 301 });
  }

  return NextResponse.next();
}

// Run on all routes except Next.js internals and static assets
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico|woff|woff2|ttf|css|js)).*)',
  ],
};
