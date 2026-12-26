import js from '@eslint/js';
import eslintReact from '@eslint-react/eslint-plugin';
import stylistic from '@stylistic/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier/flat';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { flatConfigs as importX } from 'eslint-plugin-import-x';
import jsxA11y from 'eslint-plugin-jsx-a11y-x';
import node from 'eslint-plugin-n';
import reactHooks from 'eslint-plugin-react-hooks';
import { configs as regexp } from 'eslint-plugin-regexp';
import { configs as sonarjs } from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';
import globals from 'globals';
import { configs as tseslint } from 'typescript-eslint';

const COMMONJS_FILES = [
  'gatsby-config.js',
  'gatsby-node.js',
  'plugins/**/*.js',
];

export default defineConfig(
  globalIgnores(['.cache/', 'public/']),
  {
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: 'error',
    },
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    settings: {
      'import-x/resolver-next': [createTypeScriptImportResolver()],
      'jsx-a11y-x': {
        components: { GatsbyImage: 'img', Img: 'img', Link: 'a' },
      },
    },
  },

  js.configs.all,
  tseslint.all,
  eslintReact.configs['all-type-checked'],
  reactHooks.configs.flat['recommended-latest'],
  jsxA11y.configs.strict,
  importX.recommended,
  importX.typescript,
  unicorn.configs.all,
  sonarjs.recommended,
  regexp['flat/all'],
  prettier,

  {
    plugins: { '@stylistic': stylistic },
    rules: {
      '@stylistic/jsx-curly-brace-presence': ['error', 'never'],
      '@stylistic/jsx-self-closing-comp': 'error',
      '@stylistic/quotes': [
        'error',
        'single',
        { allowTemplateLiterals: 'never', avoidEscape: true },
      ],
      '@stylistic/spaced-comment': 'error',

      'import-x/extensions': ['error', 'never', { json: 'always' }],
      'import-x/first': 'error',
      'import-x/newline-after-import': 'error',
      'import-x/no-absolute-path': 'error',
      'import-x/no-amd': 'error',
      'import-x/no-cycle': 'error',
      'import-x/no-duplicates': 'error',
      'import-x/no-dynamic-require': 'error',
      'import-x/no-extraneous-dependencies': 'error',
      'import-x/no-import-module-exports': 'error',
      'import-x/no-mutable-exports': 'error',
      'import-x/no-named-default': 'error',
      'import-x/no-relative-packages': 'error',
      'import-x/no-self-import': 'error',
      'import-x/no-useless-path-segments': 'error',
      'import-x/no-webpack-loader-syntax': 'error',
      'import-x/order': [
        'error',
        {
          alphabetize: { caseInsensitive: true, order: 'asc' },
          groups: [
            'builtin',
            'external',
            ['index', 'sibling', 'parent'],
            'internal',
            'object',
          ],
          'newlines-between': 'always',
          pathGroupsExcludedImportTypes: ['builtin'],
        },
      ],
      'jsx-a11y-x/anchor-is-valid': [
        'error',
        {
          aspects: ['noHref', 'invalidHref', 'preferButton'],
          components: ['Link'],
          specialLink: ['to'],
        },
      ],
      'jsx-a11y-x/control-has-associated-label': 'error',
      'jsx-a11y-x/lang': 'error',
      'no-nested-ternary': 'error',
      'sort-imports': ['error', { ignoreDeclarationSort: true }],

      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/naming-convention': [
        'error',
        { format: ['camelCase'], selector: 'default' },
        {
          format: ['camelCase', 'PascalCase'],
          selector: ['function', 'import'],
        },
        {
          format: ['camelCase', 'PascalCase', 'UPPER_CASE'],
          selector: 'variable',
        },
        { format: ['PascalCase'], selector: 'typeLike' },
        { format: null, selector: 'objectLiteralProperty' },
      ],
      'func-style': ['error', 'declaration', { allowArrowFunctions: true }],
      'id-length': ['error', { exceptions: ['a', 'b'], properties: 'never' }],
      'no-duplicate-imports': ['error', { allowSeparateTypeImports: true }],
      'no-void': ['error', { allowAsStatement: true }],
      'one-var': ['error', 'never'],
      'regexp/no-obscure-range': [
        'error',
        { allowed: ['alphanumeric', '가-힣'] },
      ],
      'unicorn/filename-case': [
        'error',
        {
          cases: { camelCase: true, kebabCase: true, pascalCase: true },
          ignore: [/SEO\.tsx?$/u],
        },
      ],
      'unicorn/numeric-separators-style': [
        'error',
        { onlyIfContainsSeparator: true },
      ],

      'max-lines': 'off',
      'max-lines-per-function': 'off',
      'max-statements': 'off',

      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/prefer-readonly-parameter-types': 'off',
      'unicorn/name-replacements': 'off',
      'unicorn/no-null': 'off',
      camelcase: 'off',

      // 지원 브라우저(iOS 15.6, Chrome 109)에 없는 문법이다.
      'regexp/require-unicode-sets-regexp': 'off',
      'unicorn/prefer-temporal': 'off',
      // 숫자로 시작하는 제목 id는 CSS 선택자로 찾을 수 없다.
      'unicorn/prefer-query-selector': 'off',
      'unicorn/prefer-observer-apis': 'off',
      'unicorn/prefer-global-this': 'off',

      '@typescript-eslint/no-magic-numbers': 'off',
      'capitalized-comments': 'off',
      'no-ternary': 'off',
      'no-undefined': 'off',
      'sort-keys': 'off',
      'unicorn/consistent-arrow-return-style': 'off',
      'unicorn/no-asterisk-prefix-in-documentation-comments': 'off',
      'unicorn/single-line-block-comment-style': 'off',
      'unicorn/default-export-style': 'off',
      'unicorn/prefer-smaller-scope': 'off',
    },
  },
  {
    files: ['*.mjs', ...COMMONJS_FILES],
    extends: [node.configs['flat/mixed-esm-and-cjs']],
    settings: { n: { version: '^22.22.2 || ^24.15.0 || >=26.0.0' } },
  },
  {
    files: COMMONJS_FILES,
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/unbound-method': 'off',
      'unicorn/prefer-module': 'off',
    },
  },
  {
    // 글 본문, 구조화 데이터, 테마 초기화 스크립트는 직접 만든 HTML이다.
    files: [
      'gatsby-ssr.js',
      'src/components/Layout/SEO.tsx',
      'src/domains/post/Content.tsx',
    ],
    rules: { '@eslint-react/dom-no-dangerously-set-innerhtml': 'off' },
  },
  {
    files: ['src/styles/emotion.d.ts'],
    rules: {
      '@typescript-eslint/consistent-type-definitions': 'off',
      '@typescript-eslint/no-empty-object-type': [
        'error',
        { allowInterfaces: 'with-single-extends' },
      ],
    },
  },
);
