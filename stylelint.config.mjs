export default {
  extends: ['stylelint-config-standard', 'stylelint-config-html/astro'],
  ignoreDisables: true,
  overrides: [
    {
      files: ['src/styles/tokens.css'],
      rules: { 'function-disallowed-list': [] },
    },
  ],
  plugins: ['@double-great/stylelint-a11y'],
  rules: {
    'custom-property-empty-line-before': [
      'always',
      { ignore: ['after-custom-property', 'first-nested'] },
    ],

    'color-named': 'never',
    'color-no-hex': true,
    'function-disallowed-list': ['/^(rgb|hsl|hwb|lab|lch|oklab|oklch)a?$/'],

    'declaration-no-important': true,
    'declaration-property-value-disallowed-list': {
      '/^(animation|transition)/': [String.raw`/\d+m?s\b/`],
    },
    'font-weight-notation': 'numeric',
    'max-nesting-depth': 3,
    'no-unknown-animations': true,
    'selector-max-id': 0,

    'selector-pseudo-class-no-unknown': [
      true,
      { ignorePseudoClasses: ['global'] },
    ],
    'selector-type-no-unknown': [true, { ignore: ['custom-elements'] }],

    'a11y/font-size-is-readable': true,
    'a11y/no-obsolete-attribute': true,
    'a11y/no-obsolete-element': true,
    'a11y/no-outline-none': true,
    'a11y/no-spread-text': true,
    'a11y/no-text-align-justify': true,
    'a11y/selector-pseudo-class-focus': true,
  },
};
