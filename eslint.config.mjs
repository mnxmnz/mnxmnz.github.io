import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier/flat';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { configs as astro } from 'eslint-plugin-astro';
import { flatConfigs as importX } from 'eslint-plugin-import-x';
import node from 'eslint-plugin-n';
import { configs as regexp } from 'eslint-plugin-regexp';
import { configs as sonarjs } from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';
import globals from 'globals';
import { configs as tseslint } from 'typescript-eslint';

const LAYERS = {
  build: [
    'components',
    'domains',
    'layouts',
    'markdown',
    'pages',
    'queries',
    'utils',
  ],
  components: ['domains', 'layouts', 'markdown', 'pages', 'queries'],
  domains: ['layouts', 'markdown', 'pages', 'queries'],
  layouts: ['markdown', 'pages', 'queries'],
  markdown: ['components', 'domains', 'layouts', 'pages', 'queries'],
  queries: ['components', 'domains', 'layouts', 'markdown', 'pages'],
  utils: ['components', 'domains', 'layouts', 'markdown', 'pages', 'queries'],
};

const IGNORED_NUMBERS = [-1, 0, 1, 2];

const SPACED_STATEMENTS = [
  'class',
  'export',
  'function',
  'multiline-block-like',
  'return',
  'throw',
  'type',
];

export default defineConfig(
  globalIgnores(['.astro/', 'dist/']),
  {
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: 'error',
    },
    settings: {
      'import-x/core-modules': ['astro:assets', 'astro:content'],
      'import-x/resolver-next': [createTypeScriptImportResolver()],
    },
  },

  js.configs.all,
  {
    rules: { 'no-magic-numbers': ['error', { ignore: IGNORED_NUMBERS }] },
  },
  {
    extends: [tseslint.all],
    files: ['**/*.{astro,ts}'],
    rules: {
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/naming-convention': [
        'error',
        {
          format: ['camelCase'],
          selector: [
            'variableLike',
            'method',
            'accessor',
            'classProperty',
            'typeProperty',
          ],
        },
        {
          format: ['camelCase', 'PascalCase'],
          selector: ['function', 'import'],
        },
        {
          format: ['camelCase', 'PascalCase', 'UPPER_CASE'],
          selector: 'variable',
        },
        {
          format: ['camelCase'],
          leadingUnderscore: 'allow',
          modifiers: ['unused'],
          selector: 'parameter',
        },
        { format: ['PascalCase'], selector: 'typeLike' },
      ],
      '@typescript-eslint/no-magic-numbers': [
        'error',
        { ignore: IGNORED_NUMBERS },
      ],
      '@typescript-eslint/prefer-readonly-parameter-types': [
        'error',
        {
          allow: [
            {
              from: 'lib',
              name: [
                'Date',
                'Element',
                'HTMLButtonElement',
                'HTMLElement',
                'MouseEvent',
                'URL',
              ],
            },
          ],
          ignoreInferredTypes: true,
          treatMethodsAsReadonly: true,
        },
      ],
    },
  },
  importX.recommended,
  importX.typescript,
  unicorn.configs.all,
  sonarjs.recommended,
  regexp['flat/all'],
  astro['flat/all'],
  prettier,

  {
    plugins: { '@stylistic': stylistic },
    rules: {
      '@stylistic/lines-between-class-members': [
        'error',
        'always',
        { exceptAfterSingleLine: true },
      ],
      '@stylistic/padding-line-between-statements': [
        'error',
        { blankLine: 'always', next: SPACED_STATEMENTS, prev: '*' },
        { blankLine: 'always', next: '*', prev: SPACED_STATEMENTS },
        { blankLine: 'always', next: '*', prev: ['const', 'let'] },
        { blankLine: 'any', next: ['const', 'let'], prev: ['const', 'let'] },
      ],
      '@stylistic/quotes': [
        'error',
        'single',
        { allowTemplateLiterals: 'never', avoidEscape: true },
      ],
      '@stylistic/spaced-comment': 'error',

      'import-x/extensions': [
        'error',
        'never',
        { astro: 'always', json: 'always', svg: 'always' },
      ],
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
      'import-x/no-restricted-paths': [
        'error',
        {
          basePath: 'src',
          zones: Object.entries(LAYERS).map(([target, from]) => ({
            from,
            target,
          })),
        },
      ],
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

      'no-nested-ternary': 'error',
      'sort-imports': ['error', { ignoreDeclarationSort: true }],

      'func-style': ['error', 'declaration', { allowArrowFunctions: true }],
      'id-length': ['error', { exceptions: ['a', 'b'], properties: 'never' }],
      'no-duplicate-imports': ['error', { allowSeparateTypeImports: true }],
      'no-void': ['error', { allowAsStatement: true }],
      'one-var': ['error', 'never'],

      'unicorn/consistent-class-member-order': [
        'error',
        {
          order: [
            'static-field',
            'static-block',
            'static-method',
            'private-field',
            'public-field',
            'constructor',
            'public-method',
            'private-method',
          ],
        },
      ],
      'unicorn/filename-case': [
        'error',
        { cases: { camelCase: true, kebabCase: true, pascalCase: true } },
      ],
      'unicorn/name-replacements': ['error', { allowList: { Props: true } }],
      'unicorn/relative-url-style': ['error', 'always'],
      'unicorn/single-line-block-comment-style': ['error', 'single-line'],

      'sort-keys': ['error', 'asc', { allowLineSeparatedGroups: true }],

      'unicorn/consistent-arrow-return-style': 'off',
    },
  },
  {
    files: ['**/*.astro'],
    languageOptions: {
      parserOptions: {
        extraFileExtensions: ['.astro'],
        project: './tsconfig.json',
        projectService: false,
      },
    },
  },
  {
    files: ['src/components/layout/Seo.astro'],
    rules: { 'astro/no-set-html-directive': 'off' },
  },
  {
    files: [
      'src/components/layout/BaseHead.astro',
      'src/domains/book/BookList.astro',
      'src/layouts/BaseLayout.astro',
    ],
    rules: { 'astro/no-unsafe-inline-scripts': 'off' },
  },
  {
    files: ['src/**/*.{astro,ts}'],
    ignores: ['src/content.config.ts', 'src/queries/**'],
    rules: { 'no-restricted-imports': ['error', 'astro:content'] },
  },
  {
    extends: [node.configs['flat/recommended-module']],
    files: ['*.config.{mjs,ts}', 'src/{build,markdown}/**/*.ts'],
    settings: { n: { version: '>=26.0.0' } },
  },
);
