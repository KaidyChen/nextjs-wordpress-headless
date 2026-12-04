import { NextResponse } from 'next/server';
import { bridge, tokenPattern } from '../../../lib/preview';
import { cms, site } from '../../../lib/wordpress';

export async function POST(request: Request) {
  if (request.headers.get('origin') !== cms.origin) return new Response('Invalid preview origin', { status: 403 });
  const ticket = (await request.formData()).get('ticket');
  if (typeof ticket !== 'string' || !tokenPattern.test(ticket)) return new Response('Invalid preview ticket', { status: 403 });
  const grant = await bridge('exchange', ticket);
  if (!grant) return new Response('Preview expired. Open Preview in WordPress again.', { status: 403 });
  if (!Number.isSafeInteger(grant.id) || grant.id < 1 || typeof grant.session !== 'string' || !tokenPattern.test(grant.session)) throw new Error('Invalid preview grant from WordPress');
  const path = `/preview/${grant.id}`;
  const res = NextResponse.redirect(new URL(path, site), 303);
  res.cookies.set('moko_preview', grant.session, { httpOnly: true, sameSite: 'lax', secure: site.protocol === 'https:', maxAge: 900, path });
  return res;
}
