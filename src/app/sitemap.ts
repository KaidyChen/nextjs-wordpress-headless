import type { MetadataRoute } from 'next';
import { entryAt, graphql, homeMetadata, metadata } from '../lib/wordpress';
import { canonicalUrl, indexable, site } from '../lib/site';
import { languageTag } from '../lib/i18n';

type Connection = { nodes: { uri: string; seo: { canonical: string; metaRobotsNoindex: string } | null;
  language?: { code: string } | null; translations?: { uri: string; language: { code: string } | null }[] }[];
  pageInfo: { hasNextPage: boolean; endCursor: string | null } };
const collections = ['posts', 'pages', 'categories', 'tags', 'postFormats', 'users', 'mediaItems'] as const;

export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!indexable) return [];
  const urls = new Map<string, Record<string, string>>();
  const root = await entryAt('/');
  const rootTranslationUris = new Set<string>();
  if (root && '__typename' in root && (root.__typename === 'Page' || root.__typename === 'Post')) {
    for (const translation of root.translations || []) {
      rootTranslationUris.add(translation.uri.replace(/\/+$/, '') || '/');
    }
  }
  const head = root ? metadata(root) : await homeMetadata();
  if (typeof head.robots === 'object' && head.robots?.index && String(head.alternates?.canonical) === site.href) {
    const languages = Object.fromEntries(Object.entries(head.alternates?.languages || {}).map(([code, url]) => [code, String(url)]));
    const rootUrls = Object.entries(languages).filter(([code]) => code !== 'x-default').map(([, url]) => url);
    for (const url of rootUrls.length ? rootUrls : [site.href]) urls.set(url, languages);
  }
  await Promise.all(collections.map(async collection => {
    const filter = collection === 'posts' || collection === 'pages' ? ',where:{status:PUBLISH}' : collection === 'users' ? ',where:{hasPublishedPosts:[POST]}' : '';
    const localizedFields = collection === 'posts' || collection === 'pages' ? 'language{code} translations{uri language{code}}' : '';
    const query = `query Sitemap($after:String){items:${collection}(first:100,after:$after${filter}){
      nodes{uri ${localizedFields} seo{canonical metaRobotsNoindex}} pageInfo{hasNextPage endCursor}}}`;
    let after: string | null = null;
    const seen = new Set<string>();
    for (;;) {
      const { items }: {items: Connection} = await graphql(query, { after });
      for (const node of items.nodes) {
        if (!node.uri || node.uri === '/' || rootTranslationUris.has(node.uri.replace(/\/+$/, '') || '/')
          || node.seo?.metaRobotsNoindex === 'noindex') continue;
        const url = canonicalUrl(node.uri);
        if (url.origin !== site.origin || url.search || url.hash || /^\/(?:preview|api|_next)(?:\/|$)/.test(url.pathname)) continue;
        if (!node.seo?.canonical || canonicalUrl(node.seo.canonical).href === url.href) {
          const translations = [{ uri: node.uri, language: node.language }, ...(node.translations || [])];
          const languages = Object.fromEntries(translations
            .filter((translation) => translation.uri && translation.language?.code)
            .map((translation) => [languageTag(translation.language!.code), canonicalUrl(translation.uri).href]));
          if (translations.some((translation) => translation.language?.code.toLowerCase().split(/[-_]/)[0] === 'en')) {
            const english = translations.find((translation) => translation.language?.code.toLowerCase().split(/[-_]/)[0] === 'en');
            if (english) languages['x-default'] = canonicalUrl(english.uri).href;
          }
          urls.set(url.href, languages);
        }
        if (urls.size > 50000) throw new Error('Sitemap exceeds the single-file limit. Split the sitemap before deployment.');
      }
      if (!items.pageInfo.hasNextPage) break;
      after = items.pageInfo.endCursor;
      if (!after || seen.has(after)) throw new Error(`Invalid sitemap pagination: ${collection}`);
      seen.add(after);
    }
  }));
  return [...urls.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([url, languages]) => ({
    url: url.replaceAll('&', '&amp;'),
    ...(Object.keys(languages).length ? { alternates: { languages } } : {}),
  }));
}
