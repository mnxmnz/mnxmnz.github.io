import { getImage } from 'astro:assets';

import type { ImageMetadata } from 'astro';
import { defineHastPlugin, markdownToHtml } from 'satteri';

type PostSource = Readonly<{
  body?: string | undefined;
  filePath?: string | undefined;
}>;

const IMAGES = import.meta.glob<ImageMetadata>(
  '/src/content/posts/*/images/**',
  { eager: true, import: 'default' },
);

export async function renderPostHtml({
  body = '',
  filePath = '',
}: PostSource): Promise<string> {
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

  return html;
}
