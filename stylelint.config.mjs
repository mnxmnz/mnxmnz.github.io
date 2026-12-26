export default {
  extends: ['stylelint-config-standard', 'stylelint-config-html/astro'],
  ignoreDisables: true,
  overrides: [
    {
      files: ['src/styles/tokens.css'],
      rules: { 'function-disallowed-list': [] },
    },
  ],
  rules: {
    'custom-property-empty-line-before': [
      'always',
      { ignore: ['after-custom-property', 'first-nested'] },
    ],

    'color-named': 'never',
    'color-no-hex': true,
    'function-disallowed-list': ['/^(rgb|hsl|hwb|lab|lch|oklab|oklch)a?$/'],

    'declaration-no-important': true,
    'font-weight-notation': 'numeric',
    'max-nesting-depth': 3,
    'no-unknown-animations': true,
    'selector-max-id': 0,

    'selector-pseudo-class-no-unknown': [
      true,
      { ignorePseudoClasses: ['global'] },
    ],
    'selector-type-no-unknown': [true, { ignore: ['custom-elements'] }],
  },
};
