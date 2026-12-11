import { cache } from 'react';
import { decode } from 'he';
import type { Metadata } from 'next';

import { cms, canonicalUrl, indexable } from './site';
import { publicCache } from './public-cache';
import { mediaUrl, optionalMediaUrl } from './media';
import { defaultLocale, languageTag, localizedHref, type Locale } from './i18n';
export { cms, site } from './site';
type Image = { sourceUrl: string } | null;
type SEO = {
  title: string; metaDesc: string; canonical: string; metaRobotsNoindex: string; metaRobotsNofollow: string;
  opengraphTitle: string; opengraphDescription: string; opengraphImage: Image;
  twitterTitle: string; twitterDescription: string; twitterImage: Image;
};
type Language = { code: string } | null;
type Translation = { uri: string; language: Language };
type Entry = { __typename: 'Post' | 'Page'; title: string; content: string | null; uri: string; status: string;
  language: Language; translations: Translation[]; seo: SEO | null };
type Listing = { title: string; uri: string };
type Archive = { __typename: 'Category' | 'Tag' | 'PostFormat' | 'User'; title: string; uri: string; content: string | null;
  seo: SEO | null; posts: { nodes: Listing[]; pageInfo: { hasNextPage: boolean; endCursor: string } } };
type Media = { __typename: 'MediaItem'; title: string; uri: string; content: string | null; seo: SEO | null; sourceUrl: string | null };
type PublicNode = Entry | Archive | Media;

export async function graphql<T>(query: string, variables = {}): Promise<T> {
  const res = await fetch(new URL('/graphql', cms), { method: 'POST', ...publicCache,
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query, variables }), signal: AbortSignal.timeout(12000) });
  if (!res.ok) throw new Error(`WordPress GraphQL: HTTP ${res.status}`);
  const body = await res.json();
  if (body.errors?.length || !body.data) throw new Error(`WordPress GraphQL: ${body.errors?.[0]?.message || 'missing data'}`);
  return body.data;
}

const seoFields = `seo { title metaDesc canonical metaRobotsNoindex metaRobotsNofollow
  opengraphTitle opengraphDescription opengraphImage { sourceUrl } twitterTitle twitterDescription twitterImage { sourceUrl } }`;
const fields = `title content uri status language { code } translations { uri language { code } } ${seoFields}`;
const archiveFields = `title:name content:description uri ${seoFields}
  posts(first:20,after:$after,where:{status:PUBLISH}){nodes{title uri} pageInfo{hasNextPage endCursor}}`;
export const entryAt = cache(async (uri: string, after?: string): Promise<PublicNode | null> => {
  const { nodeByUri: n } = await graphql<{ nodeByUri: PublicNode | {__typename: 'ContentType'} | null }>(`query Entry($uri:String!,$after:String) {
    nodeByUri(uri:$uri){__typename ... on Page {${fields}} ... on Post {${fields}}
    ... on Category {${archiveFields}} ... on Tag {${archiveFields}} ... on PostFormat {${archiveFields}} ... on User {${archiveFields}}
    ... on MediaItem {title uri content:description sourceUrl ${seoFields}}} }`, { uri, after });
  switch (n?.__typename) {
    case 'Post': case 'Page': return n.status === 'publish' ? n : null;
    case 'Category': case 'Tag': case 'PostFormat': case 'User': case 'MediaItem': return n;
    default: return null;
  }
});

type PageTranslation = Translation;
export const localizedFrontPageUri = cache(async (languageCode: string): Promise<string | null> => {
  const { nodeByUri } = await graphql<{ nodeByUri: { translations: PageTranslation[] } | null }>(`query FrontPageTranslations {
    nodeByUri(uri: "/") { ... on Page { translations { uri language { code } } } }
  }`);
  const requestedLanguage = languageCode.toLowerCase().split(/[-_]/)[0];
  const translation = nodeByUri?.translations.find(({ language }) =>
    language?.code.toLowerCase().split(/[-_]/)[0] === requestedLanguage
  );
  return translation?.uri ?? null;
});
export const localizedFrontPage = cache(async (languageCode: string): Promise<PublicNode | null> => {
  const uri = await localizedFrontPageUri(languageCode);
  return uri ? entryAt(uri) : null;
});

export const localizedContentHref = cache(async (uri: string, locale: Locale): Promise<string> => {
  if (!uri.startsWith('/') || uri.startsWith('//')) return uri;
  const match = uri.match(/^([^?#]*)([?#].*)?$/);
  const pathname = match?.[1] || uri;
  const suffix = match?.[2] || '';
  const currentRoute = pathname.split('/').filter(Boolean)[0]?.toLowerCase().replaceAll('_', '-');
  if (currentRoute === locale.toLowerCase().replaceAll('_', '-')) return localizedHref(uri, locale);
  const entry = locale === defaultLocale ? null : await entryAt(pathname);
  if (!entry || (entry.__typename !== 'Page' && entry.__typename !== 'Post')) return localizedHref(uri, locale);
  const language = locale.toLowerCase().split(/[-_]/)[0];
  const translationUri = (entry.translations || []).find((translation) =>
    translation.language?.code.toLowerCase().split(/[-_]/)[0] === language
  )?.uri;
  return translationUri ? `${translationUri}${suffix}` : localizedHref(uri, locale);
});

export const home = cache(() => graphql<{ generalSettings: {title:string; description:string}; posts:{nodes:Listing[]}; pages:{nodes:Listing[]} }>(`{
  generalSettings{title description} posts(first:10,where:{status:PUBLISH}){nodes{title uri}}
  pages(first:10,where:{status:PUBLISH}){nodes{title uri}} }`));

export async function homeMetadata(): Promise<Metadata> {
  // The posts index is a ContentType, which has no WPGraphQL Yoast SEO field.
  const endpoint = new URL('/wp-json/yoast/v1/get_head', cms);
  endpoint.searchParams.set('url', cms.href);
  const res = await fetch(endpoint, { ...publicCache, signal: AbortSignal.timeout(12000) });
  if (!res.ok) throw new Error(`Yoast homepage: HTTP ${res.status}`);
  const { json, status } = await res.json();
  if (status !== 200 || !json) throw new Error('Yoast homepage metadata unavailable');
  const canonical = canonicalUrl(json.canonical || '/');
  return { title: decode(json.title), description: json.description, alternates: { canonical },
    robots: { index: indexable && json.robots?.index !== 'noindex', follow: json.robots?.follow !== 'nofollow' },
    openGraph: { title: json.og_title, description: json.og_description, url: canonical, images: json.og_image?.map((image: {url:string}) => ({...image,url:mediaUrl(image.url)})) },
    twitter: { title: json.twitter_title, description: json.twitter_description, images: optionalMediaUrl(json.twitter_image) } };
}

export function metadata(entry: PublicNode): Metadata {
  const seo = entry.seo;
  const title = decode(seo?.title || entry.title);
  const canonical = canonicalUrl(seo?.canonical || entry.uri);
  const translations = '__typename' in entry && (entry.__typename === 'Page' || entry.__typename === 'Post')
    ? [{ uri: entry.uri, language: entry.language }, ...(entry.translations || [])]
    : [];
  const isLocalizedHomepage = translations.some((translation) => translation.uri.replace(/\/+$/, '') === '');
  const languages = Object.fromEntries(translations
    .filter((translation) => translation.language?.code && translation.uri)
    .map((translation) => {
      const locale = translation.language!.code.toLowerCase().split(/[-_]/)[0];
      const href = isLocalizedHomepage ? (locale === defaultLocale ? '/' : `/${locale}/`) : translation.uri;
      return [languageTag(translation.language!.code), canonicalUrl(href).href];
    }));
  const defaultTranslation = translations.find((translation) =>
    translation.language?.code.toLowerCase().split(/[-_]/)[0] === defaultLocale
  );
  if (defaultTranslation) languages['x-default'] = canonicalUrl(defaultTranslation.uri).href;
  return { title, description: seo?.metaDesc ? decode(seo.metaDesc) : undefined,
    alternates: { canonical, ...(Object.keys(languages).length ? { languages } : {}) },
    robots: { index: indexable && seo?.metaRobotsNoindex !== 'noindex', follow: seo?.metaRobotsNofollow !== 'nofollow' },
    openGraph: { url: canonical, type: entry.__typename === 'Post' ? 'article' : 'website', title: decode(seo?.opengraphTitle || title),
      description: decode(seo?.opengraphDescription || seo?.metaDesc || ''), images: optionalMediaUrl(seo?.opengraphImage?.sourceUrl) },
    twitter: { title: decode(seo?.twitterTitle || seo?.opengraphTitle || title), description: decode(seo?.twitterDescription || seo?.opengraphDescription || ''),
      images: optionalMediaUrl(seo?.twitterImage?.sourceUrl || seo?.opengraphImage?.sourceUrl) } };
}
