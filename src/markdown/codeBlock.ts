import type { ShikiConfig } from 'astro';

type ShikiTransformer = NonNullable<ShikiConfig['transformers']>[number];

export const codeBlock: ShikiTransformer = {
  name: 'code-block',
  preprocess(_code, options) {
    // 시간 제한이 있으면 빌드가 느릴 때 색이 빠진 채로 끝난다.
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
