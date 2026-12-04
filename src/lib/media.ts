import { cms, site } from './site';

const uploads = '/wp-content/uploads/';
const imageFile = /\.(?:avif|gif|jpe?g|png|webp|ico)$/i;
export const imageMime = /^image\/(?:avif|gif|jpeg|png|webp|x-icon|vnd\.microsoft\.icon)$/i;

export function uploadSource(parts: string[]) {
  if (!parts.length || !imageFile.test(parts[parts.length - 1]) || parts.some(p => !p || p.startsWith('.') || /[\\/%:?#\x00-\x1f\x7f]/.test(p))) return null;
  return new URL(uploads + parts.map(encodeURIComponent).join('/'), cms);
}

export function mediaUrl(value: string): string {
  const url = URL.parse(value, cms);
  if (!url || url.origin !== cms.origin || url.username || url.password || !url.pathname.startsWith(uploads)) return value;
  const path = url.pathname.slice(uploads.length);
  try {
    if (!uploadSource(path.split('/').map(decodeURIComponent))) return value;
  } catch (error) {
    if (error instanceof URIError) return value;
    throw error;
  }
  return new URL('/media/' + path + url.search + url.hash, site).href;
}

export function optionalMediaUrl(url?: string) {
  return url ? mediaUrl(url) : undefined;
}
