// 색은 GlobalStyle의 --color-code-* 변수를 쓴다. 겹치면 더 자세한 이름이 이긴다.
const SCOPES = {
  punctuation: [
    'punctuation',
    'meta.brace',
    'keyword.operator',
    'storage.type.function.arrow',
  ],
  property: [
    'meta.object-literal.key',
    'variable.other.property',
    'variable.other.object.property',
    'support.variable.property',
    'support.type.property-name',
    'variable.object.property',
    'entity.name.tag.yaml',
    'entity.other.attribute-name',
  ],
  tag: [
    'entity.name.tag',
    'support.class.component',
    'variable.parameter',
    'variable.language',
  ],
  type: [
    'entity.name.type',
    'entity.name.class',
    'entity.other.inherited-class',
    'support.type.primitive',
    'support.type.builtin',
    'support.class',
    'storage.type.c',
    'storage.type.built-in',
  ],
  function: ['entity.name.function', 'support.function', 'entity.name.command'],
  number: [
    'constant.numeric',
    'constant.language',
    'constant.other',
    'constant.character.escape',
    'support.constant',
    'keyword.other.unit',
    'variable.other.constant.property',
  ],
  string: [
    'string',
    'punctuation.definition.string',
    'punctuation.definition.template-expression',
  ],
  keyword: [
    'keyword',
    'keyword.control',
    'keyword.operator.expression',
    'keyword.operator.new',
    'storage',
  ],
  comment: ['comment', 'punctuation.definition.comment'],
};

const TEXT = 'var(--color-text-primary)';

const theme = {
  name: 'blog',
  fg: TEXT,
  bg: 'transparent',
  settings: [
    { settings: { foreground: TEXT } },
    { scope: 'meta.template.expression', settings: { foreground: TEXT } },
    ...Object.entries(SCOPES).map(([role, scope]) => ({
      scope,
      settings: { foreground: `var(--color-code-${role})` },
    })),
  ],
};

const findCode = node =>
  node.type === 'code' ? [node] : (node.children ?? []).flatMap(findCode);

// 빌드할 때 코드 블록에 색을 입힌다.
module.exports = async ({ markdownAST, reporter }) => {
  const { bundledLanguages, codeToHtml } = await import('shiki');

  for (const node of findCode(markdownAST)) {
    const label = node.lang ?? 'text';
    const known = label === 'text' || label in bundledLanguages;
    if (!known) {
      reporter.warn(`Shiki가 모르는 언어라 색 없이 보여 준다: ${label}`);
    }

    const html = await codeToHtml(node.value, {
      lang: known ? label : 'text',
      theme,
      tabindex: false,
    });
    node.type = 'html';
    node.value = `<div class="gatsby-highlight" data-language="${label}">${html}</div>`;
  }
};
