import type { Theme } from '@emotion/react';
import { Global, css } from '@emotion/react';
import emotionReset from 'emotion-reset';

import { media } from './theme';

const style = (theme: Theme) => css`
  ${emotionReset}

  :root {
    color-scheme: light;

    --color-text-primary: rgb(41 40 45);
    --color-text-secondary: rgb(113 108 112);
    --color-text-on-accent: rgb(255 255 255);
    --color-surface-default: rgb(255 255 255);
    --color-surface-glass: rgb(255 255 255 / 92%);
    --color-surface-subtle: rgb(246 245 243);
    --color-surface-accent: rgb(239 239 250);
    --color-surface-code: rgb(246 246 249);
    --color-border-subtle: rgb(98 92 96 / 14%);
    --color-border-default: rgb(98 92 96 / 30%);
    --color-accent-default: rgb(95 95 166);

    /* plugins/gatsby-remark-shiki에서 쓴다. */
    --color-code-keyword: rgb(122 62 157);
    --color-code-string: rgb(47 111 79);
    --color-code-number: rgb(154 75 0);
    --color-code-function: rgb(43 95 168);
    --color-code-tag: rgb(168 50 90);
    --color-code-type: rgb(11 110 118);
    --color-code-property: rgb(65 82 143);
    --color-code-comment: rgb(112 107 117);
    --color-code-punctuation: rgb(95 91 102);
    --font-size-h1: 3rem;
    --font-size-h2: 2.2rem;

    ${media.mobile} {
      --font-size-h1: 2.6rem;
      --font-size-h2: 2rem;
    }
  }

  :root[data-theme='dark'] {
    color-scheme: dark;

    --color-text-primary: rgb(236 236 239);
    --color-text-secondary: rgb(163 163 171);
    --color-text-on-accent: rgb(26 26 30);
    --color-surface-default: rgb(26 26 30);
    --color-surface-glass: rgb(26 26 30 / 92%);
    --color-surface-subtle: rgb(35 35 40);
    --color-surface-accent: rgb(43 43 60);
    --color-surface-code: rgb(35 35 41);
    --color-border-subtle: rgb(255 255 255 / 10%);
    --color-border-default: rgb(255 255 255 / 24%);
    --color-accent-default: rgb(169 169 228);
    --color-code-keyword: rgb(207 166 234);
    --color-code-string: rgb(143 208 174);
    --color-code-number: rgb(240 178 122);
    --color-code-function: rgb(143 184 240);
    --color-code-tag: rgb(240 154 184);
    --color-code-type: rgb(127 209 209);
    --color-code-property: rgb(179 191 240);
    --color-code-comment: rgb(154 154 163);
    --color-code-punctuation: rgb(181 181 189);
  }

  *,
  *::after,
  *::before {
    box-sizing: border-box;
    margin: 0;
    border: 0;
    padding: 0;
  }

  html,
  body,
  #___gatsby,
  #gatsby-focus-wrapper {
    width: 100%;
    height: 100%;
    color: ${theme.colors.text.primary};
    background-color: ${theme.colors.surface.default};
    font-family:
      'Pretendard Variable',
      Pretendard,
      -apple-system,
      BlinkMacSystemFont,
      system-ui,
      Roboto,
      'Helvetica Neue',
      'Segoe UI',
      'Apple SD Gothic Neo',
      'Noto Sans KR',
      'Malgun Gothic',
      'Apple Color Emoji',
      'Segoe UI Emoji',
      'Segoe UI Symbol',
      sans-serif;
    font-weight: 400;
  }

  html {
    font-size: 62.5%;

    /* 옆으로 밀어도 화면이 딸려 오지 않게 하고, 짧은 화면에서도 스크롤바 자리를 남겨 화면이 옆으로 밀리지 않게 한다. */
    overflow: hidden scroll;

    /* 누를 때 브라우저가 까는 파란 상자 대신, 누른 것만 살짝 흐려진다. */
    -webkit-tap-highlight-color: transparent;
  }

  body {
    font-size: ${theme.fontSize.md};
    line-height: ${theme.lineHeight.base};
    word-break: keep-all;
    overflow-wrap: break-word;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  a,
  button {
    transition: color ${theme.transition};
  }

  input,
  button {
    border: none;
    font: inherit;
    color: inherit;
    background-color: transparent;
  }

  a:focus-visible,
  button:focus-visible,
  input:focus-visible,
  textarea:focus-visible,
  select:focus-visible,
  [tabindex]:focus-visible {
    outline: 2px solid ${theme.colors.accent.default};
    outline-offset: 2px;
  }

  a:focus:not(:focus-visible),
  button:focus:not(:focus-visible),
  input:focus:not(:focus-visible),
  textarea:focus:not(:focus-visible),
  select:focus:not(:focus-visible) {
    outline: none;
  }

  :is(a, button, summary):active {
    opacity: 0.6;
  }

  img {
    user-select: none;
    -webkit-user-drag: none;
  }

  ::-webkit-scrollbar {
    width: 10px;
  }

  ::-webkit-scrollbar-thumb {
    border: 2px solid transparent;
    border-radius: 10px;
    background-clip: padding-box;
    background-color: ${theme.colors.text.secondary};
  }

  ::-webkit-scrollbar-track {
    border-radius: 10px;
    background-color: ${theme.colors.surface.subtle};
  }

  ::selection {
    background-color: ${theme.colors.accent.default};
    color: ${theme.colors.text.onAccent};
  }
`;

function GlobalStyle() {
  return <Global styles={style} />;
}

export default GlobalStyle;
