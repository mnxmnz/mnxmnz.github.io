const TOKENS = [
  {
    role: 'punctuation',
    scope: [
      'punctuation',
      'meta.brace',
      'keyword.operator',
      'storage.type.function.arrow',
    ],
  },
  {
    role: 'property',
    scope: [
      'meta.object-literal.key',
      'variable.other.property',
      'variable.other.object.property',
      'support.variable.property',
      'support.type.property-name',
      'variable.object.property',
      'entity.name.tag.yaml',
      'entity.other.attribute-name',
    ],
  },
  {
    role: 'tag',
    scope: [
      'entity.name.tag',
      'support.class.component',
      'variable.parameter',
      'variable.language',
    ],
  },
  {
    role: 'type',
    scope: [
      'entity.name.type',
      'entity.name.class',
      'entity.other.inherited-class',
      'support.type.primitive',
      'support.type.builtin',
      'support.class',
      'storage.type.c',
      'storage.type.built-in',
    ],
  },
  {
    role: 'function',
    scope: ['entity.name.function', 'support.function', 'entity.name.command'],
  },
  {
    role: 'number',
    scope: [
      'constant.numeric',
      'constant.language',
      'constant.other',
      'constant.character.escape',
      'support.constant',
      'keyword.other.unit',
      'variable.other.constant.property',
    ],
  },
  {
    role: 'string',
    scope: [
      'string',
      'punctuation.definition.string',
      'punctuation.definition.template-expression',
    ],
  },
  {
    role: 'keyword',
    scope: [
      'keyword',
      'keyword.control',
      'keyword.operator.expression',
      'keyword.operator.new',
      'storage',
    ],
  },
  { role: 'comment', scope: ['comment', 'punctuation.definition.comment'] },
];

const TEXT = 'var(--color-text-primary)';

export const shikiTheme = {
  bg: 'transparent',
  fg: TEXT,
  name: 'blog',
  settings: [
    { settings: { foreground: TEXT } },
    { scope: 'meta.template.expression', settings: { foreground: TEXT } },
    ...TOKENS.map(({ role, scope }) => ({
      scope,
      settings: { foreground: `var(--color-code-${role})` },
    })),
  ],
};
