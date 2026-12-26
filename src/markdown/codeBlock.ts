import type { ShikiConfig } from 'astro';

type ShikiTransformer = NonNullable<ShikiConfig['transformers']>[number];

export const codeBlock: ShikiTransformer = {
  name: 'code-block',
  preprocess(_code, options) {
    options.tokenizeTimeLimit = 0;
  },
  root(root) {
    root.children = root.children
      .filter(child => child.type === 'element')
      .map(pre => ({
        children: [pre],
        properties: { 'data-language': pre.properties['dataLanguage'] },
        tagName: 'code-block',
        type: 'element',
      }));
  },
};
