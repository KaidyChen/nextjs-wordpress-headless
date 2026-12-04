import sanitize from 'sanitize-html';
import { decode } from 'he';
import parseSrcset from 'parse-srcset';
import { mediaUrl } from '../lib/media';
import { cms } from '../lib/wordpress';
import { InquiryForm } from './inquiry-form';

export function Article({ title, content, preview = false }: {title: string; content: string | null; preview?: boolean}) {
  const html = sanitize(content || '', {
    allowedTags: [...sanitize.defaults.allowedTags, 'img', 'picture', 'source', 'figure', 'figcaption', 'details', 'summary'],
    allowedAttributes: { ...sanitize.defaults.allowedAttributes, '*': ['class', 'id'], img: ['src', 'srcset', 'sizes', 'alt', 'width', 'height', 'loading'], source: ['srcset', 'sizes', 'media', 'type'] },
    transformTags: { '*': (tagName, attribs) => {
      if (tagName === 'img' && attribs.src) attribs.src = mediaUrl(attribs.src);
      if ((tagName === 'img' || tagName === 'source') && attribs.srcset) {
        attribs.srcset = parseSrcset(attribs.srcset).map(({ url, w, d }) => mediaUrl(url) + (w ? ` ${w}w` : d ? ` ${d}x` : '')).join(', ');
      }
      if (tagName !== 'a') return { tagName, attribs };
      if (attribs.href) attribs.href = mediaUrl(attribs.href);
      if (attribs.href?.startsWith(cms.origin + '/') && !attribs.href.startsWith(cms.origin + '/wp-content/')) {
        const u = new URL(attribs.href);
        if (!u.pathname.startsWith('//')) attribs.href = u.pathname + u.search + u.hash;
      }
      return { tagName, attribs };
    } }
  });
  return <article><h1>{decode(title)}</h1><div dangerouslySetInnerHTML={{ __html: html }} />
    {content?.includes('<!--headless-inquiry-form-->') && <InquiryForm preview={preview} />}</article>;
}
