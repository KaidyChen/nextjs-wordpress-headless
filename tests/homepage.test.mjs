import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { setTimeout as wait } from 'node:timers/promises';

async function startSite(t, categorySlug, posts) {
  const queries = [];
  const cms = createServer(async (req, res) => {
    let raw = '';
    for await (const chunk of req) raw += chunk;
    const body = raw ? JSON.parse(raw) : {};
    res.setHeader('content-type', 'application/json');
    if (body.query?.includes('query ProjectHeader')) {
      return res.end(JSON.stringify({ data: {
        generalSettings: { language: 'en_US' },
        menuItems: { nodes: [
          { id: 'parent', parentId: null, label: 'PCB Services', url: '#' },
          { id: 'child', parentId: 'parent', label: 'Manufacturing', url: '/manufacturing/' },
        ], pageInfo: { hasNextPage: false } },
      } }));
    }
    queries.push(body.query || '');
    if (body.query?.includes('query HomeBlog')) {
      const selected = body.variables.categoryName === categorySlug ? posts.map(post => ({
        ...post,
        featuredImage: post.featuredImage && { node: {
          ...post.featuredImage.node,
          sourceUrl: post.featuredImage.node.sourceUrl.replace('https://cms.example.test', cmsUrl),
        } },
      })) : [];
      return res.end(JSON.stringify({ data: { posts: { nodes: selected } } }));
    }
    if (body.query?.includes('nodeByUri')) {
      return res.end(JSON.stringify({ data: { nodeByUri: {
        __typename: 'Page', title: 'CMS home', content: '', uri: '/', status: 'publish', seo: null,
      } } }));
    }
    res.writeHead(400);
    res.end(JSON.stringify({ errors: [{ message: 'Unexpected GraphQL query' }] }));
  });
  cms.listen(0, '127.0.0.1');
  await once(cms, 'listening');
  const cmsUrl = `http://127.0.0.1:${cms.address().port}`;

  const probe = createServer().listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const port = probe.address().port;
  await new Promise(resolve => probe.close(resolve));
  const base = `http://127.0.0.1:${port}`;
  const server = spawn(process.execPath, [
    createRequire(import.meta.url).resolve('next/dist/bin/next'),
    'start', '-H', '127.0.0.1', '-p', String(port),
  ], {
    env: {
      ...process.env,
      MOKOPCB_HOMEPAGE: 'true',
      MOKOPCB_BLOG_CATEGORY_SLUG: categorySlug,
      WORDPRESS_URL: cmsUrl,
      SITE_URL: base,
      SITE_INDEXABLE: 'false',
      WORDPRESS_WEBHOOK_SECRET: '',
    },
    stdio: 'inherit',
  });
  t.after(async () => {
    server.kill();
    await new Promise(resolve => cms.close(resolve));
  });

  for (let i = 0; i < 100; i++) {
    try {
      await fetch(`${base}/robots.txt`);
      break;
    } catch (error) {
      if (i === 99 || server.exitCode !== null) throw error;
      await wait(100);
    }
  }
  return { base, queries };
}

test('homepage is static, reads the CMS menu and filters the latest three posts by category', async t => {
  const { base, queries } = await startSite(t, 'en-blog', [
    {
      title: 'PCB Design Update', uri: '/pcb-design-update/', date: '2026-03-20T08:00:00',
      excerpt: '<p>New manufacturing notes.</p>',
      featuredImage: { node: { sourceUrl: 'https://cms.example.test/wp-content/uploads/blog.webp', altText: 'PCB board' } },
    },
  ]);
  const response = await fetch(base);
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const fragment of [
    'One-Stop PCB Manufacturing',
    'What We Serve',
    'PCB &amp; PCBA Manufacturing Capabilities',
    'From File Upload to Production and Delivery',
    'Certifications &amp; Compliance',
    'Industries Served by MOKOPCB',
    'PCB &amp; PCBA FAQ',
    'PCB Services',
    'Manufacturing',
    'Latest Blog',
    'PCB Design Update',
    '/media/2026/12/mokopcb-logo.webp',
    '/media/blog.webp',
  ]) assert.ok(html.includes(fragment), fragment);
  assert.match(html, /lang="en-US"/);
  assert.doesNotMatch(html, /homepageContent|PUBLIC HEADLINE|<footer/);
  assert.equal(queries.filter(query => query.includes('query HomeBlog')).length, 1);
  assert.match(queries.find(query => query.includes('query HomeBlog')), /posts\(first:3,/);
});

test('homepage omits the Latest Blog section when its configured language category has no posts', async t => {
  const { base, queries } = await startSite(t, 'empty-language-category', []);
  const response = await fetch(base);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.doesNotMatch(html, /id="latest-blog"|Latest Blog/);
  assert.equal(queries.filter(query => query.includes('query HomeBlog')).length, 1);
});
