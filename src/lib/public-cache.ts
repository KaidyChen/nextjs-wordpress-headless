export const publicTag = 'wordpress-public';
export const webhookSecret = process.env.WORDPRESS_WEBHOOK_SECRET;
if (webhookSecret && webhookSecret.length < 32) throw new Error('WORDPRESS_WEBHOOK_SECRET must contain at least 32 characters.');

export const publicCache: RequestInit = webhookSecret
  ? { cache: 'force-cache', next: { revalidate: 60, tags: [publicTag] } }
  : { cache: 'no-store' };
