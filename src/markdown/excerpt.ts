import truncate from 'lodash-es/truncate';
import type { MdastPluginDefinition } from 'satteri';
import { defineMdastPlugin } from 'satteri';

const MAX_LENGTH = 120;

export function excerpt(): MdastPluginDefinition {
  const paragraphs: string[] = [];

  return defineMdastPlugin({
    after(_root, context) {
      if (!context.data.astro) {
        return;
      }

      const text = paragraphs.join(' ').replaceAll(/\s+/gv, ' ').trim();

      if (text === '') {
        return;
      }

      context.data.astro.frontmatter['excerpt'] = truncate(text, {
        length: MAX_LENGTH,
        omission: '…',
      });
    },
    name: 'excerpt',
    paragraph(node, context) {
      paragraphs.push(context.textContent(node, { includeImageAlt: false }));
    },
  });
}
