import getReadingTime from 'reading-time';
import { defineMdastPlugin } from 'satteri';

const KOREAN_CHARACTERS_PER_MINUTE = 500;

export const readingTime = defineMdastPlugin({
  after(root, context) {
    if (!context.data.astro) {
      return;
    }

    const { minutes } = getReadingTime(
      context.textContent(root, { includeImageAlt: false }),
      {
        wordsPerMinute: KOREAN_CHARACTERS_PER_MINUTE,
      },
    );

    context.data.astro.frontmatter['readingTime'] = Math.ceil(minutes);
  },
  name: 'reading-time',
});
