import { canonicalUrl } from './site';
import { graphql } from './wordpress';
import type { Locale } from './i18n';

export const projectHome = process.env.MOKOPCB_HOMEPAGE === 'true';

export type BlogCard = {
  title: string;
  uri: string;
  date: string | null;
  excerpt: string | null;
  featuredImage: { node: { sourceUrl: string; altText: string | null } | null } | null;
  language?: { code: string } | null;
};

export async function blogCards(locale: Locale = 'en'): Promise<BlogCard[]> {
  const localeSuffix = locale.toUpperCase().replaceAll('-', '_');
  const categoryName = (process.env[`MOKOPCB_BLOG_CATEGORY_SLUG_${localeSuffix}`]
    || (locale === 'en' ? process.env.MOKOPCB_BLOG_CATEGORY_SLUG : '') || '').trim();
  if (!categoryName) return [];
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(categoryName)) {
    throw new Error('MOKOPCB_BLOG_CATEGORY_SLUG must be a WordPress category slug.');
  }

  const { posts } = await graphql<{ posts: { nodes: BlogCard[] } }>(`query HomeBlog($categoryName:String!) {
    posts(first:3,where:{status:PUBLISH,categoryName:$categoryName}) {
      nodes { title uri date excerpt language { code } featuredImage { node { sourceUrl altText } } }
    }
  }`, { categoryName });
  const languagePosts = posts.nodes.filter((post) =>
    (post.language?.code.toLowerCase().split(/[-_]/)[0] || 'en') === locale.toLowerCase().split(/[-_]/)[0]
  );
  return languagePosts.slice(0, 3);
}

export async function latestBlogCards(locale: Locale = 'en'): Promise<BlogCard[]> {
  const { posts } = await graphql<{ posts: { nodes: BlogCard[] } }>(`query LatestLocalizedPosts {
    posts(first:100,where:{status:PUBLISH}) {
      nodes { title uri date excerpt language { code } featuredImage { node { sourceUrl altText } } }
    }
  }`);
  return posts.nodes.filter((post) =>
    (post.language?.code.toLowerCase().split(/[-_]/)[0] || 'en') === locale.toLowerCase().split(/[-_]/)[0]
  ).slice(0, 3);
}

export function safeLink(value: string) {
  if (!value || value === '#') return undefined;
  if (value.startsWith('#')) return value;
  const url = canonicalUrl(value);
  return ['https:', 'http:', 'tel:', 'mailto:'].includes(url.protocol) ? url.href : undefined;
}
