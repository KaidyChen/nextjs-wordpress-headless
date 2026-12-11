import { NextRequest, NextResponse } from 'next/server';
import { indexable, site } from './lib/site';
import { localeFromPath } from './lib/i18n';

export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-site-locale', localeFromPath(request.nextUrl.pathname));
  requestHeaders.set('x-site-pathname', request.nextUrl.pathname);
  const res = NextResponse.next({ request: { headers: requestHeaders } });
  if (!indexable || request.headers.get('host') !== site.host) res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return res;
}
