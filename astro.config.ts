import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import { getLastModifiedDates } from './src/build/lastModified';
import { codeBlock } from './src/markdown/codeBlock';
import { excerpt } from './src/markdown/excerpt';
import { externalLinks } from './src/markdown/externalLinks';
import { images } from './src/markdown/images';
import { readingTime } from './src/markdown/readingTime';
import { shikiTheme } from './src/markdown/shikiTheme';

const CONTENT_WIDTH = 720;
const RETINA_MOBILE_WIDTH = 1080;

const lastModifiedDates = getLastModifiedDates();

export default defineConfig({
  image: {
    breakpoints: [CONTENT_WIDTH, RETINA_MOBILE_WIDTH, CONTENT_WIDTH * 2],
    layout: 'constrained',
    service: { entrypoint: './src/build/previewService.ts' },
  },
  integrations: [
    sitemap({
      filter: page => !page.endsWith('/privacy/'),
      serialize(item) {
        const { pathname } = new URL(item.url);

        return { ...item, ...lastModifiedDates.get(pathname) };
      },
    }),
  ],
  markdown: {
    processor: satteri({
      hastPlugins: [externalLinks, images],
      mdastPlugins: [excerpt, readingTime],
    }),
    shikiConfig: { theme: shikiTheme, transformers: [codeBlock] },
  },
  prefetch: { prefetchAll: true },
  site: 'https://mnxmnz.github.io',
  trailingSlash: 'always',
  vite: { build: { target: ['chrome109', 'safari15.6'] } },
});
