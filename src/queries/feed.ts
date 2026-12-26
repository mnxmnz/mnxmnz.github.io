import { getImage } from 'astro:assets';

import type { ImageMetadata } from 'astro';
import type { Transformer } from 'sanitize-html';
import sanitizeHtml from 'sanitize-html';
import { defineHastPlugin, markdownToHtml } from 'satteri';

type PostSource = Readonly<{
  body?: string | undefined;
  filePath?: string | undefined;
}>;

const IMAGES = import.meta.glob<ImageMetadata>(
  '/src/content/posts/*/images/**',
  { eager: true, import: 'default' },
);

function sanitizeFeedHtml(html: string, pageUrl: string): string {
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

export async function renderFeedContent(
  { body = '', filePath = '' }: PostSource,
  pageUrl: string,
): Promise<string> {
  const images = defineHastPlugin({
    element: {
      filter: ['img'],
      async visit(node, context) {
        const { pathname } = new URL(
          String(node.properties.src),
          `file:///${filePath}`,
        );
        const image = IMAGES[decodeURI(pathname)];

        if (!image) {
          throw new Error(`이미지를 찾을 수 없다: ${pathname}`);
        }

        const { src } = await getImage({ src: image });

        context.setProperty(node, 'src', src);
        context.setProperty(node, 'width', image.width);
        context.setProperty(node, 'height', image.height);
      },
    },
    name: 'feed-images',
  });

  const { html } = await markdownToHtml(body, {
    features: { smartPunctuation: true },
    hastPlugins: [images],
  });

  return sanitizeFeedHtml(html, pageUrl);
}
