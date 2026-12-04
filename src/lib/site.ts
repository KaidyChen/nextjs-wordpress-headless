function origin(name: 'WORDPRESS_URL' | 'SITE_URL') {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is required. Configure the site environment first.`);
  const url = new URL(value);
  if (!['https:', 'http:'].includes(url.protocol) || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error(`${name} must be an HTTP(S) origin without credentials, path or query.`);
  }
  if (url.protocol === 'http:' && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) throw new Error(`${name} requires HTTPS outside localhost.`);
  return url;
}

export const cms = origin('WORDPRESS_URL');
export const site = origin('SITE_URL');
if (cms.origin === site.origin) throw new Error('WORDPRESS_URL and SITE_URL must use separate origins.');
if (!['true', 'false'].includes(process.env.SITE_INDEXABLE ?? 'false')) throw new Error('SITE_INDEXABLE must be true or false.');
export const indexable = process.env.SITE_INDEXABLE === 'true';
if (indexable && site.protocol !== 'https:') throw new Error('An indexable site requires a public HTTPS SITE_URL.');

export function canonicalUrl(value: string) {
  const url = new URL(value, site);
  if (url.origin !== cms.origin && url.origin !== site.origin) return url;
  const mapped = new URL(site);
  mapped.pathname = url.pathname.replace(/\/+$/, '') || '/';
  mapped.search = url.search;
  mapped.hash = url.hash;
  return mapped;
}
