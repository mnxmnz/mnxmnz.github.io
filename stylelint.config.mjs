/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  customSyntax: 'postcss-styled-syntax',
  // 주석으로 규칙을 끌 수 없다. 예외는 이 파일에만 둔다.
  ignoreDisables: true,
  rules: {
    // 색은 GlobalStyle에만 적고, 다른 파일에서는 theme.colors로 쓴다.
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
        // Gatsby가 만드는 최상위 요소의 id다.
        'selector-id-pattern': '^(___gatsby|gatsby-focus-wrapper)$',
        'selector-max-id': 1,
      },
    },
  ],
};
