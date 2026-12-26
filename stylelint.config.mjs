/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  customSyntax: 'postcss-styled-syntax',
  ignoreDisables: true,
  rules: {
    'color-named': 'never',
    'color-no-hex': true,
    'function-disallowed-list': ['/^(rgb|hsl|hwb|lab|lch|oklab|oklch)a?$/'],

    'declaration-no-important': true,
    'font-weight-notation': 'numeric',
    'max-nesting-depth': 3,
    'no-unknown-animations': true,
    'selector-max-id': 0,
  },
  overrides: [
    {
      files: ['src/styles/GlobalStyle.tsx'],
      rules: {
        'function-disallowed-list': null,
        'selector-id-pattern': '^(___gatsby|gatsby-focus-wrapper)$',
        'selector-max-id': 1,
      },
    },
  ],
};
