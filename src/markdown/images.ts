import type { HastPluginDefinition } from 'satteri';
import { defineHastPlugin } from 'satteri';

const SIZES = '(min-width: 760px) 720px, calc(100vw - 40px)';

export function images(): HastPluginDefinition {
  let isFirst = true;

  return defineHastPlugin({
    element: {
      filter: ['img'],
      visit(node, context) {
        context.setProperty(node, 'sizes', SIZES);

        if (isFirst) {
          context.setProperty(node, 'priority', true);
        }

        isFirst = false;
      },
    },
    name: 'images',
  });
}
