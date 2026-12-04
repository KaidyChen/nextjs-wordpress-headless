import { imageMime, uploadSource } from '../../../lib/media';

type Context = { params: Promise<{ path: string[] }> };

async function serve(request: Request, { params }: Context) {
  const source = uploadSource((await params).path);
  if (!source) return new Response(null, { status: 404 });
  const upstream = await fetch(source, { method: request.method, cache: 'no-store', redirect: 'manual',
    headers: { 'Accept-Encoding': 'identity' }, signal: AbortSignal.timeout(20000) });
  const type = upstream.headers.get('content-type')?.split(';')[0].trim() || '';
  if (upstream.status !== 200 || !imageMime.test(type)) {
    await upstream.body?.cancel();
    return new Response(null, { status: [403, 404, 410].includes(upstream.status) ? upstream.status : 502 });
  }
  // Build fresh headers: the CMS host's noindex and cookies do not apply to the public image.
  const headers = new Headers({ 'Content-Type': type, 'X-Content-Type-Options': 'nosniff',
    'Cache-Control': upstream.headers.get('cache-control') || 'public, max-age=3600' });
  const length = upstream.headers.get('content-length');
  if (length && !upstream.headers.has('content-encoding')) headers.set('Content-Length', length);
  return new Response(upstream.body, { headers });
}

export { serve as GET, serve as HEAD };
