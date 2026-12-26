import { defineHastPlugin } from 'satteri';

export const externalLinks = defineHastPlugin({
  element: {
    filter: ['a'],
    visit(node, context) {
      const { href } = node.properties;

      if (!(typeof href === 'string' && /^https?:/v.test(href))) {
        return;
      }

      context.setProperty(node, 'target', '_blank');
      context.setProperty(node, 'rel', 'noreferrer noopener');
    },
  },
  name: 'external-links',
});
