import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';

import { SITE } from '@/constants/site';
import { renderFeedContent } from '@/queries/feed';
import { getPosts, toPostLink } from '@/queries/posts';
import { toAbsoluteUrl } from '@/utils/url';

export const GET: APIRoute = async () => {
  const posts = await getPosts();

  const items = await Promise.all(
    posts.map(async post => {
      const { title, date, summary } = post.data;
      const link = toAbsoluteUrl(toPostLink(post).href);

      return {
        content: await renderFeedContent(post, link),
        description: summary,
        link,
        pubDate: date,
        title,
      };
    }),
  );

  return rss({
    customData: '<language>ko</language>',
    description: SITE.description,
    items,
    site: toAbsoluteUrl('/'),
    title: SITE.title,
  });
};
