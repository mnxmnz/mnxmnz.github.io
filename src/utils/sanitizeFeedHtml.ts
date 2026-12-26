import type { Transformer } from 'sanitize-html';
import sanitizeHtml from 'sanitize-html';

export function sanitizeFeedHtml(html: string, pageUrl: string): string {
  const toAbsolute =
    (attribute: string): Transformer =>
    (tagName, attribs) => {
      const path = attribs[attribute];

      if (typeof path !== 'string') {
        return { attribs, tagName };
      }

      const url = new URL(path, pageUrl);

      return { attribs: { ...attribs, [attribute]: url.href }, tagName };
    };

  return sanitizeHtml(html, {
    allowedAttributes: {
      a: ['href'],
      img: ['src', 'alt', 'width', 'height'],
    },
    allowedTags: [
      ...sanitizeHtml.defaults.allowedTags.filter(tag => tag !== 'span'),
      'details',
      'img',
      'summary',
    ],
    transformTags: { a: toAbsolute('href'), img: toAbsolute('src') },
  });
}
