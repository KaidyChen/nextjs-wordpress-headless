import { canonicalUrl } from './site';
import { graphql } from './wordpress';

export const projectHome = process.env.MOKOPCB_HOMEPAGE === 'true';

export type BlogCard = {
  title: string;
  uri: string;
  date: string | null;
  excerpt: string | null;
  featuredImage: { node: { sourceUrl: string; altText: string | null } | null } | null;
};

export async function blogCards(): Promise<BlogCard[]> {
  const categoryName = process.env.MOKOPCB_BLOG_CATEGORY_SLUG?.trim();
  if (!categoryName) return [];
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(categoryName)) {
    throw new Error('MOKOPCB_BLOG_CATEGORY_SLUG must be a WordPress category slug.');
  }

  const { posts } = await graphql<{ posts: { nodes: BlogCard[] } }>(`query HomeBlog($categoryName:String!) {
    posts(first:3,where:{status:PUBLISH,categoryName:$categoryName}) {
      nodes { title uri date excerpt featuredImage { node { sourceUrl altText } } }
    }
  }`, { categoryName });
  return posts.nodes;
}

export function safeLink(value: string) {
  if (!value || value === '#') return undefined;
  if (value.startsWith('#')) return value;
  const url = canonicalUrl(value);
  return ['https:', 'http:', 'tel:', 'mailto:'].includes(url.protocol) ? url.href : undefined;
}
