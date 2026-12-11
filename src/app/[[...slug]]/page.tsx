import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { decode } from 'he';
import { Article } from '../../components/article';
import { Homepage } from '../../components/homepage';
import { projectHome } from '../../lib/homepage';
import { mediaUrl } from '../../lib/media';
import { entryAt, home, homeMetadata, localizedFrontPage, localizedFrontPageUri, metadata } from '../../lib/wordpress';
import { resolveCodePage } from '../../content/pages/routes';
import { PcbDesignEngineeringPage } from '../../components/pages/pcb-design-engineering';
import { localizedHref, routeLocale } from '../../lib/i18n';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{slug?: string[]}>; searchParams: Promise<{after?: string | string[]}> };
async function cursor(props: Props) {
  const { after } = await props.searchParams;
  return typeof after === 'string' ? after : undefined;
}
async function uri({ params }: Props) {
  const { slug } = await params;
  return slug ? '/' + slug.map(encodeURIComponent).join('/') + '/' : '/';
}
async function entryFor(path: string, after?: string) {
  const languageHome = /^\/([a-z]{2}(?:-[a-z0-9]+)*)\/$/i.exec(path);
  if (languageHome) return localizedFrontPage(languageHome[1]);
  return entryAt(path, after);
}
function normalizedPath(path: string) {
  let decodedPath = path;
  try { decodedPath = decodeURIComponent(path); } catch {}
  const segments = decodedPath.split('/').filter(Boolean);
  return segments.length ? `/${segments.join('/')}/` : '/';
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const path = await uri(props);
  const entry = await entryFor(path, await cursor(props));
  if (entry) return metadata(entry);
  if (path !== '/') notFound();
  return homeMetadata();
}
export default async function Page(props: Props) {
  const path = await uri(props);
  const { locale } = routeLocale(path);
  const codePage = resolveCodePage(path);
  if (codePage?.key === 'pcb-design-engineering' && codePage.locale !== 'en') {
    const entry = await entryAt(path);
    if (!entry || entry.__typename !== 'Page') notFound();
    return <PcbDesignEngineeringPage locale={codePage.locale} />;
  }
  const localizedPage = /^\/([a-z]{2}(?:-[a-z0-9]+)*)\/.+\/$/i.exec(path);
  if (localizedPage) {
    const frontPageUri = await localizedFrontPageUri(localizedPage[1]);
    if (frontPageUri && normalizedPath(frontPageUri) === normalizedPath(path)) {
      permanentRedirect(`/${localizedPage[1].toLowerCase()}/`);
    }
  }
  const entry = await entryFor(path, await cursor(props));
  if (projectHome && path === '/') return <Homepage />;
  if (entry && 'posts' in entry) return <><Article {...entry} locale={locale} /><ul>{entry.posts.nodes.map(post =>
    <li key={post.uri}><a href={localizedHref(post.uri, locale)}>{decode(post.title)}</a></li>)}</ul>
    {entry.posts.pageInfo.hasNextPage && <a rel="next" href={`?after=${encodeURIComponent(entry.posts.pageInfo.endCursor)}`}>Next page</a>}</>;
  if (entry?.__typename === 'MediaItem') return <><Article {...entry} locale={locale} />{entry.sourceUrl && <a href={mediaUrl(entry.sourceUrl)}>Open media file</a>}</>;
  if (entry) return <Article {...entry} locale={locale} />;
  if (path !== '/') notFound();
  const { generalSettings, posts, pages } = await home();
  return <><h1>{decode(generalSettings.title)}</h1><nav aria-label="Published content"><ul>{[...pages.nodes, ...posts.nodes].map(item =>
    <li key={item.uri}><a href={localizedHref(item.uri, locale)}>{decode(item.title)}</a></li>)}</ul></nav></>;
}
