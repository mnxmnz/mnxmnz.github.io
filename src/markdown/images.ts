import { defineHastPlugin } from 'satteri';

const SIZES = '(min-width: 760px) 720px, calc(100vw - 40px)';

export const images = defineHastPlugin({
  element: {
    filter: ['img'],
    visit(node, context) {
      context.setProperty(node, 'sizes', SIZES);
    },
  },
  name: 'images',
});
