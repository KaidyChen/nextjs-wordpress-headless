import type { MetadataRoute } from 'next';
import { entryAt, graphql, homeMetadata, metadata } from '../lib/wordpress';
import { canonicalUrl, indexable, site } from '../lib/site';

type Connection = { nodes: { uri: string; seo: { canonical: string; metaRobotsNoindex: string } | null }[];
  pageInfo: { hasNextPage: boolean; endCursor: string | null } };
const collections = ['posts', 'pages', 'categories', 'tags', 'postFormats', 'users', 'mediaItems'] as const;

export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!indexable) return [];
  const urls = new Set<string>();
  const root = await entryAt('/');
  const head = root ? metadata(root) : await homeMetadata();
  if (typeof head.robots === 'object' && head.robots?.index && String(head.alternates?.canonical) === site.href) urls.add(site.href);
  await Promise.all(collections.map(async collection => {
    const filter = collection === 'posts' || collection === 'pages' ? ',where:{status:PUBLISH}' : collection === 'users' ? ',where:{hasPublishedPosts:[POST]}' : '';
    const query = `query Sitemap($after:String){items:${collection}(first:100,after:$after${filter}){
      nodes{uri seo{canonical metaRobotsNoindex}} pageInfo{hasNextPage endCursor}}}`;
    let after: string | null = null;
    const seen = new Set<string>();
    for (;;) {
      const { items }: {items: Connection} = await graphql(query, { after });
      for (const node of items.nodes) {
        if (!node.uri || node.uri === '/' || node.seo?.metaRobotsNoindex === 'noindex') continue;
        const url = canonicalUrl(node.uri);
        if (url.origin !== site.origin || url.search || url.hash || /^\/(?:preview|api|_next)(?:\/|$)/.test(url.pathname)) continue;
        if (!node.seo?.canonical || canonicalUrl(node.seo.canonical).href === url.href) urls.add(url.href);
        if (urls.size > 50000) throw new Error('Sitemap exceeds the single-file limit. Split the sitemap before deployment.');
      }
      if (!items.pageInfo.hasNextPage) break;
      after = items.pageInfo.endCursor;
      if (!after || seen.has(after)) throw new Error(`Invalid sitemap pagination: ${collection}`);
      seen.add(after);
    }
  }));
  return [...urls].sort().map(url => ({ url: url.replaceAll('&', '&amp;') }));
}
