import assert from 'node:assert/strict';

const site = new URL(process.env.SITE_URL), cms = new URL(process.env.WORDPRESS_URL);
const launch = process.argv.includes('--launch');
const enabled = process.env.SITE_INDEXABLE === 'true';
const read = url => fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
const isBlocked = header => /(?:^|[\s,:])(?:noindex|none)\b/i.test(header || '');
const checks = [];
async function check(label, fn) {
  try { await fn(); console.log(`PASS ${label}`); }
  catch (error) { checks.push(label); console.error(`FAIL ${label}: ${error.message}`); }
}
await check('frontend homepage and canonical', async () => {
  const res = await read(site); assert.equal(res.status, 200);
  const head = (await res.text()).split('</head>')[0];
  assert.ok(head.includes(`rel="canonical" href="${site.origin}`) && new URL(head.match(/rel="canonical" href="([^"]+)"/)[1]).href === site.href, 'unexpected homepage canonical');
  const blocked = isBlocked(res.headers.get('x-robots-tag')) || isBlocked(head.match(/<meta name="robots" content="([^"]+)"/)?.[1]);
  if (!enabled || launch) assert.equal(blocked, !enabled, 'unexpected homepage robots policy');
});
await check('robots and sitemap', async () => {
  const robots = await read(new URL('/robots.txt', site)); assert.equal(robots.status, 200);
  assert.equal((await robots.text()).includes(`Sitemap: ${site.origin}/sitemap.xml`), enabled);
  const map = await read(new URL('/sitemap.xml', site)); assert.equal(map.status, 200);
  const xml = await map.text(); assert.match(xml, /<urlset\b/);
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
  assert.ok(urls.every(url => url.origin === site.origin && !/^\/preview(?:\/|$)/.test(url.pathname)), 'unexpected URL in sitemap');
  if (!enabled) assert.equal(urls.length, 0);
  if (launch) assert.ok(urls.some(url => url.href === site.href), 'indexable homepage missing');
});
await check('anonymous preview isolation', async () => {
  const res = await read(new URL('/preview/1', site)); assert.equal(res.status, 404); assert.ok(isBlocked(res.headers.get('x-robots-tag')));
});
if (launch) {
  await check('launch mode explicitly enabled', () => assert.ok(enabled && site.protocol === 'https:' && site.origin !== cms.origin));
  await check('CMS GraphQL remains available and noindex', async () => {
    const res = await fetch(new URL('/graphql', cms), {method:'POST', redirect:'manual', signal:AbortSignal.timeout(15000),
      headers:{'content-type':'application/json'},body:JSON.stringify({query:'{generalSettings{title}}'})});
    assert.equal(res.status, 200); assert.ok(isBlocked(res.headers.get('x-robots-tag')));
    assert.equal(typeof (await res.json()).data?.generalSettings?.title, 'string');
  });
  for (const path of ['/', '/wp-json/', process.env.CMS_STATIC_PATH]) await check(`CMS noindex ${path || '(static file)'}`, async () => {
    assert.ok(path, 'set CMS_STATIC_PATH to an existing upload or static file');
    const url = new URL(path, cms); assert.equal(url.origin, cms.origin);
    const res = await read(url); assert.ok(isBlocked(res.headers.get('x-robots-tag')), 'missing X-Robots-Tag: noindex');
    if (path === '/') { assert.ok([301,302,307,308].includes(res.status)); assert.equal(new URL(res.headers.get('location'), cms).origin, site.origin); }
    else assert.equal(res.status, 200);
    await res.body?.cancel();
  });
  await check('Yoast page noindex is preserved', async () => {
    assert.ok(process.env.NOINDEX_PATH, 'set NOINDEX_PATH to a published page marked noindex in Yoast');
    const url = new URL(process.env.NOINDEX_PATH, site); assert.equal(url.origin, site.origin);
    const res = await read(url); assert.equal(res.status, 200);
    const head = (await res.text()).split('</head>')[0]; assert.ok(isBlocked(head.match(/<meta name="robots" content="([^"]+)"/)?.[1]));
    const map = await read(new URL('/sitemap.xml', site)); assert.ok(!(await map.text()).includes(`<loc>${url.href}</loc>`));
  });
}
if (checks.length) process.exitCode = 1;
