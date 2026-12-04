import { createHmac, timingSafeEqual } from 'node:crypto';
import { revalidateTag } from 'next/cache';
import { publicTag, webhookSecret } from '../../../lib/public-cache';

export async function POST(request: Request) {
  if (!webhookSecret) return new Response(null, { status: 404 });
  const time = request.headers.get('x-headless-time') || '';
  const signature = request.headers.get('x-headless-signature') || '';
  if (!/^\d{10}$/.test(time) || Math.abs(Date.now() / 1000 - Number(time)) > 60 || !/^[0-9a-f]{64}$/.test(signature)) return new Response(null, { status: 403 });
  const expected = createHmac('sha256', webhookSecret).update(`purge:${time}`).digest();
  if (!timingSafeEqual(expected, Buffer.from(signature, 'hex'))) return new Response(null, { status: 403 });
  revalidateTag(publicTag, { expire: 0 });
  return new Response(null, { status: 204 });
}
