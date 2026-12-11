import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer, get } from 'node:http';
import { once } from 'node:events';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { setTimeout as wait } from 'node:timers/promises';
import { createHmac, randomBytes } from 'node:crypto';

test('private saved draft, public publication and withdrawal', async t => {
  const ticket = 'a'.repeat(64), session = 'b'.repeat(64);
  const secret = randomBytes(32).toString('hex');
  const inquirySecret = randomBytes(32).toString('hex');
  let inquiries = 0;
  const publicSite = 'https://www.example.test';
  let used = false, published = false, title = 'Unpublished fixture';
  const cms = createServer(async (req, res) => {
    let raw = ''; for await (const chunk of req) raw += chunk;
    const body = raw ? JSON.parse(raw) : {};
    if (req.url === '/wp-json/mokopcb/v1/inquiries') {
      const expected = createHmac('sha256', inquirySecret).update(`${req.headers['x-inquiry-time']}.${raw}`).digest('hex');
      assert.equal(req.headers['x-inquiry-signature'], expected);
      assert.deepEqual(Object.keys(body).sort(), ['company','email','message','name']);
      inquiries++;
      res.writeHead(inquiries === 1 ? 201 : 429, {'Content-Type':'application/json'});
      return res.end(JSON.stringify({saved:inquiries === 1}));
    }
    const image = origin + '/wp-content/uploads/board.webp';
    if (req.url === '/wp-content/uploads/board.webp') {
      assert.equal(req.headers.cookie, undefined);
      res.writeHead(200, {'Content-Type':'image/webp','X-Robots-Tag':'noindex','Set-Cookie':'cms=private'}); return res.end('image fixture');
    }
    if (req.url === '/wp-content/uploads/moved.webp') { res.writeHead(302,{Location:image}); return res.end(); }
    res.setHeader('Content-Type', 'application/json');
    if (body.query?.includes('query Shell')) return res.end(JSON.stringify({data:{ generalSettings:{title:'Fixture site',language:'zh_CN'}, headlessLogoUrl:null,
      primary:{menuItems:{nodes:[{id:'a',parentId:null,label:'Menu item',url:origin+'/fixture/'}],pageInfo:{hasNextPage:false}}}}}));
    if (req.url.startsWith('/wp-json/yoast/')) return res.end(JSON.stringify({ status: 200, json: { title: 'Home', robots: {index:'index'} } }));
    if (body.query?.includes('query Sitemap')) {
      const posts = body.query.includes('items:posts(');
      const next = posts && !body.variables.after;
      const nodes = !posts ? [] : next ? [
        {uri:'/hidden/',seo:{metaRobotsNoindex:'noindex'}}, {uri:'/third-party/',seo:{canonical:'https://other.test/'}},
        {uri:'/alias/',seo:{canonical:publicSite+'/fixture'}}, {uri:'/preview/7'}, {uri:'/foo/?p=12'}
      ] : published ? [{uri:'/fixture/',seo:{canonical:origin+'/fixture/'}}] : [];
      return res.end(JSON.stringify({data:{items:{nodes,pageInfo:{hasNextPage:next,endCursor:next ? 'page2' : null}}}}));
    }
    if (body.variables?.uri === '/') return res.end(JSON.stringify({data:{nodeByUri:null}}));
    if (req.url === '/graphql') return res.end(JSON.stringify({ data: { nodeByUri: published ? {
      __typename: 'Page', title, content: `<!--headless-inquiry-form--><a href="${image}"><img src="${image}" alt="Board" srcset="${image} 320w, https://other.test/board.webp 640w" sizes="100vw"></a>`, uri: '/fixture/', status: 'publish', seo: {opengraphImage:{sourceUrl:image}}
    } : null } }));
    if (req.url.endsWith('/exchange') && !used && body.token === ticket) {
      used = true; return res.end(JSON.stringify({ id: 7, session }));
    }
    if (req.url.endsWith('/read') && body.token === session) return res.end(JSON.stringify({ id: 7, title, content: '<p>Saved copy</p>' }));
    res.writeHead(403); res.end('{}');
  });
  cms.listen(0, '127.0.0.1'); await once(cms, 'listening');
  t.after(() => cms.close());
  const origin = `http://127.0.0.1:${cms.address().port}`;
  const probe = createServer().listen(0, '127.0.0.1'); await once(probe, 'listening');
  const port = probe.address().port; await new Promise(resolve => probe.close(resolve));
  const base = `http://127.0.0.1:${port}`;
  const next = spawn(process.execPath, [createRequire(import.meta.url).resolve('next/dist/bin/next'), 'start', '-H', '127.0.0.1', '-p', String(port)],
    { env: { ...process.env, MOKOPCB_HOMEPAGE:'false', SITE_URL: publicSite, WORDPRESS_URL: origin, SITE_INDEXABLE:'true', WORDPRESS_WEBHOOK_SECRET:secret, WORDPRESS_INQUIRY_SECRET:inquirySecret, CMS_SITE_CHROME:'true', CMS_PRIMARY_MENU:'primary', CMS_FOOTER_MENU:'' }, stdio: 'inherit' });
  t.after(() => next.kill());
  for (let i = 0; i < 100; i++) {
    try { await fetch(base + '/preview/7'); break; } catch (error) { if (i === 99 || next.exitCode !== null) throw error; await wait(100); }
  }
  const start = () => fetch(base + '/preview/start', { method: 'POST', headers: { origin }, body: new URLSearchParams({ ticket }), redirect: 'manual' });
  assert.equal((await fetch(base + '/fixture')).status, 404);
  assert.equal((await fetch(base + '/preview/7')).status, 404);
  const grant = await start(); assert.equal(grant.status, 303);
  assert.equal(grant.headers.get('location'), publicSite + '/preview/7');
  const cookie = grant.headers.get('set-cookie'); assert.match(cookie, /HttpOnly/i);
  const headers = { cookie: cookie.split(';')[0] };
  assert.equal((await start()).status, 403);
  assert.equal((await fetch(base + '/preview/8', { headers })).status, 404);
  const preview = await fetch(base + '/preview/7', { headers });
  assert.match(preview.headers.get('x-robots-tag'), /noindex/);
  assert.match(preview.headers.get('cache-control'), /no-store/);
  const previewHtml = await preview.text();
  assert.match(previewHtml, /<h1>Unpublished fixture<\/h1>/);
  assert.match(previewHtml, /lang="zh-CN"/);
  assert.ok(previewHtml.includes(`<a href="${publicSite}/fixture">Menu item</a>`));
  assert.doesNotMatch(previewHtml, /草稿预览 · 每 5 秒读取/);
  title = 'Updated fixture';
  assert.match(await (await fetch(base + '/preview/7', { headers })).text(), /<h1>Updated fixture<\/h1>/);
  assert.equal((await fetch(base + '/fixture', { headers })).status, 404);
  published = true;
  const purge = async (valid = true) => {
    const time = String(Math.floor(Date.now() / 1000));
    const sig = createHmac('sha256', valid ? secret : 'invalid').update(`purge:${time}`).digest('hex');
    return fetch(base + '/api/revalidate', {method:'POST',headers:{'x-headless-time':time,'x-headless-signature':sig}});
  };
  assert.equal((await purge(false)).status, 403);
  assert.equal((await fetch(base + '/fixture')).status, 404, 'invalid signature must not clear the cached unpublished result');
  assert.equal((await purge()).status, 204);
  const page = await (await fetch(base + '/fixture')).text();
  assert.match(page, /Send inquiry/);
  const inquiry = { name:'Test',company:'',email:'test@example.test',message:'Contact request',website:'' };
  const submit = (extra,origin=publicSite) => fetch(base+'/api/inquiries',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify({...inquiry,...extra})});
  assert.equal((await submit({},'https://other.test')).status,403);
  assert.equal((await submit({website:'bot'})).status,422);
  assert.equal((await submit({email:'invalid'})).status,422);
  assert.equal((await submit({message:'x'.repeat(33000)})).status,413);
  assert.equal(inquiries,0);
  assert.equal((await submit({})).status,201);
  assert.equal((await submit({})).status,429);
  assert.match(page, /<h1>Updated fixture<\/h1>/);
  const mapped = publicSite + '/media/board.webp';
  for (const part of [`src="${mapped}"`,`href="${mapped}"`,`srcset="${mapped} 320w, https://other.test/board.webp 640w"`,`content="${mapped}"`]) assert.ok(page.includes(part), part);
  await new Promise((resolve,reject) => {
    get(base+'/media/board.webp', {headers:{Host:'www.example.test',Cookie:'preview=test'}}, res => {
      let bytes='';res.on('data',c=>bytes+=c);res.on('end',()=>{try {
        assert.equal(res.statusCode,200); assert.equal(res.headers['content-type'],'image/webp');assert.equal(bytes,'image fixture');
        assert.equal(res.headers['content-security-policy'],undefined); assert.equal(res.headers['x-content-type-options'],'nosniff');
        assert.equal(res.headers['x-robots-tag'],undefined); assert.equal(res.headers['set-cookie'],undefined);resolve();
      }catch(e){reject(e);}});
    }).on('error',reject);
  });
  assert.equal((await fetch(base+'/media/moved.webp')).status,502);
  assert.equal((await fetch(base+'/media/file.php')).status,404);
  const map = await (await fetch(base + '/sitemap.xml')).text();
  assert.deepEqual([...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]), [publicSite+'/', publicSite+'/fixture']);
  assert.match(await (await fetch(base+'/robots.txt')).text(), /Sitemap: https:\/\/www.example.test\/sitemap.xml/);
  published = false;
  assert.equal((await purge()).status, 204);
  assert.equal((await fetch(base + '/fixture')).status, 404);
  assert.doesNotMatch(await (await fetch(base+'/sitemap.xml')).text(), /<loc>[^<]*fixture/);
});
