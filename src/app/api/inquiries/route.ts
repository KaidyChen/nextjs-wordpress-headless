import { createHmac } from 'node:crypto';
import { cms, site } from '../../../lib/site';

const limits = { name: 100, email: 254, company: 160, message: 4000 } as const;
const reply = (status: number, message: string) => Response.json({ message }, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request) {
  if (request.headers.get('origin') !== site.origin) return reply(403, 'Invalid form origin.');
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return reply(415, 'Expected a JSON form.');
  const reader = request.body?.getReader();
  if (!reader) return reply(400, 'Missing form.');
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 32768) { await reader.cancel(); return reply(413, 'Form is too large.'); }
    chunks.push(value);
  }
  let data;
  try { data = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch (error) { if (error instanceof SyntaxError) return reply(400, 'Invalid form.'); throw error; }
  if (!data || typeof data !== 'object' || data.website !== '') return reply(422, 'Invalid form.');
  for (const [key, max] of Object.entries(limits)) {
    if (typeof data[key] !== 'string' || data[key].length > max || (key !== 'company' && !data[key].trim())) return reply(422, `Please check the ${key} field.`);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return reply(422, 'Please enter a valid email address.');
  const secret = process.env.WORDPRESS_INQUIRY_SECRET;
  if (!secret || secret.length < 32) return reply(503, 'The inquiry form is not configured yet.');
  const body = JSON.stringify({ name: data.name.trim(), company: data.company.trim(), email: data.email, message: data.message.trim() });
  const time = String(Math.floor(Date.now() / 1000));
  try {
    const res = await fetch(new URL('/wp-json/mokopcb/v1/inquiries', cms), { method: 'POST', cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(15000),
      headers: { 'Content-Type': 'application/json', 'X-Inquiry-Time': time, 'X-Inquiry-Signature': createHmac('sha256', secret).update(`${time}.${body}`).digest('hex') }, body });
    if (res.status === 429) return reply(429, 'Please wait two minutes before submitting again.');
    if (res.status === 422) return reply(422, 'Please check your name, email and message.');
    if (res.status === 201 && (await res.json()).saved === true) return reply(201, 'Thank you. Your inquiry has been received.');
    console.error(`WordPress inquiry service: unexpected HTTP ${res.status}`);
  } catch (error) {
    console.error('WordPress inquiry request failed:', error instanceof Error ? error.name : 'unknown error');
  }
  return reply(502, 'Submission could not be confirmed. Please try again later.');
}
