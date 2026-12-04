import { NextRequest, NextResponse } from 'next/server';
import { indexable, site } from './lib/site';

export function proxy(request: NextRequest) {
  const res = NextResponse.next();
  if (!indexable || request.headers.get('host') !== site.host) res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return res;
}
