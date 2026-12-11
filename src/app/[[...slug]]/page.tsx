import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { decode } from 'he';
import { Article } from '../../components/article';
import { Homepage } from '../../components/homepage';
import { projectHome } from '../../lib/homepage';
import { mediaUrl } from '../../lib/media';
import { entryAt, home, homeMetadata, metadata } from '../../lib/wordpress';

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
export async function generateMetadata(props: Props): Promise<Metadata> {
  const path = await uri(props);
  const entry = await entryAt(path, await cursor(props));
  if (entry) return metadata(entry);
  if (path !== '/') notFound();
  return homeMetadata();
}
export default async function Page(props: Props) {
  const path = await uri(props);
  const entry = await entryAt(path, await cursor(props));
  if (projectHome && path === '/') return <Homepage />;
  if (entry && 'posts' in entry) return <><Article {...entry} /><ul>{entry.posts.nodes.map(post =>
    <li key={post.uri}><a href={post.uri}>{decode(post.title)}</a></li>)}</ul>
    {entry.posts.pageInfo.hasNextPage && <a rel="next" href={`?after=${encodeURIComponent(entry.posts.pageInfo.endCursor)}`}>Next page</a>}</>;
  if (entry?.__typename === 'MediaItem') return <><Article {...entry} />{entry.sourceUrl && <a href={mediaUrl(entry.sourceUrl)}>Open media file</a>}</>;
  if (entry) return <Article {...entry} />;
  if (path !== '/') notFound();
  const { generalSettings, posts, pages } = await home();
  return <><h1>{decode(generalSettings.title)}</h1><nav aria-label="Published content"><ul>{[...pages.nodes, ...posts.nodes].map(item =>
    <li key={item.uri}><a href={item.uri}>{decode(item.title)}</a></li>)}</ul></nav></>;
}
