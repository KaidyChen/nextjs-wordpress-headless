import sanitize from 'sanitize-html';
import { decode } from 'he';
import parseSrcset from 'parse-srcset';
import { mediaUrl } from '../lib/media';
import { cms, site } from '../lib/wordpress';
import type { Locale } from '../lib/i18n';
import { localizedHref } from '../lib/i18n';
import { InquiryForm } from './inquiry-form';

function articleLink(value: string, locale: Locale) {
  const mapped = mediaUrl(value);
  if (mapped.startsWith('#') || mapped.startsWith('?') || mapped.startsWith(`${site.origin}/media/`)) return mapped;
  try {
    const url = new URL(mapped, cms);
    if (url.origin !== cms.origin && url.origin !== site.origin) return mapped;
    return localizedHref(`${url.pathname}${url.search}${url.hash}`, locale);
  } catch {
    return mapped;
  }
}

export function Article({ title, content, preview = false, locale = 'en' }: {title: string; content: string | null; preview?: boolean; locale?: Locale}) {
  const html = sanitize(content || '', {
    allowedTags: [...sanitize.defaults.allowedTags, 'img', 'picture', 'source', 'figure', 'figcaption', 'details', 'summary'],
    allowedAttributes: { ...sanitize.defaults.allowedAttributes, '*': ['class', 'id'], img: ['src', 'srcset', 'sizes', 'alt', 'width', 'height', 'loading'], source: ['srcset', 'sizes', 'media', 'type'] },
    transformTags: { '*': (tagName, attribs) => {
      if (tagName === 'img' && attribs.src) attribs.src = mediaUrl(attribs.src);
      if ((tagName === 'img' || tagName === 'source') && attribs.srcset) {
        attribs.srcset = parseSrcset(attribs.srcset).map(({ url, w, d }) => mediaUrl(url) + (w ? ` ${w}w` : d ? ` ${d}x` : '')).join(', ');
      }
      if (tagName !== 'a') return { tagName, attribs };
      if (attribs.href) attribs.href = articleLink(attribs.href, locale);
      return { tagName, attribs };
    } }
  });
  return <article><h1>{decode(title)}</h1><div dangerouslySetInnerHTML={{ __html: html }} />
    {content?.includes('<!--headless-inquiry-form-->') && <InquiryForm preview={preview} />}</article>;
}
