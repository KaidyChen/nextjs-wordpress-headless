import type { MetadataRoute } from 'next';
import { indexable, site } from '../lib/site';

export const dynamic = 'force-dynamic';
export default function robots(): MetadataRoute.Robots {
  // Crawlers must be able to read the noindex directive on staging and preview pages.
  return { rules: { userAgent: '*', allow: '/' }, sitemap: indexable ? new URL('/sitemap.xml', site).href : undefined };
}
