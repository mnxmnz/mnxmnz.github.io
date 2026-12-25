import { Global, Theme, css } from '@emotion/react';
import emotionReset from 'emotion-reset';

import { media } from './theme';

const style = (theme: Theme) => css`
  ${emotionReset}

  :root {
    color-scheme: light;
    --color-text-primary: rgba(41, 40, 45, 1);
    --color-text-secondary: rgba(113, 108, 112, 1);
    --color-text-on-accent: rgba(255, 255, 255, 1);
    --color-surface-default: rgba(255, 255, 255, 1);
    --color-surface-glass: rgba(255, 255, 255, 0.92);
    --color-surface-subtle: rgba(246, 245, 243, 1);
    --color-surface-accent: rgba(239, 239, 250, 1);
    --color-surface-code: rgba(246, 246, 249, 1);
    --color-border-subtle: rgba(98, 92, 96, 0.14);
    --color-border-default: rgba(98, 92, 96, 0.3);
    --color-accent-default: rgba(95, 95, 166, 1);
    /* plugins/gatsby-remark-shiki에서 쓴다. */
    --color-code-keyword: rgba(122, 62, 157, 1);
    --color-code-string: rgba(47, 111, 79, 1);
    --color-code-number: rgba(154, 75, 0, 1);
    --color-code-function: rgba(43, 95, 168, 1);
    --color-code-tag: rgba(168, 50, 90, 1);
    --color-code-type: rgba(11, 110, 118, 1);
    --color-code-property: rgba(65, 82, 143, 1);
    --color-code-comment: rgba(112, 107, 117, 1);
    --color-code-punctuation: rgba(95, 91, 102, 1);
    --font-size-h1: 3rem;
    --font-size-h2: 2.2rem;

    ${media.mobile} {
      --font-size-h1: 2.6rem;
      --font-size-h2: 2rem;
    }
  }

  :root[data-theme='dark'] {
    color-scheme: dark;
    --color-text-primary: rgba(236, 236, 239, 1);
    --color-text-secondary: rgba(163, 163, 171, 1);
    --color-text-on-accent: rgba(26, 26, 30, 1);
    --color-surface-default: rgba(26, 26, 30, 1);
    --color-surface-glass: rgba(26, 26, 30, 0.92);
    --color-surface-subtle: rgba(35, 35, 40, 1);
    --color-surface-accent: rgba(43, 43, 60, 1);
    --color-surface-code: rgba(35, 35, 41, 1);
    --color-border-subtle: rgba(255, 255, 255, 0.1);
    --color-border-default: rgba(255, 255, 255, 0.24);
    --color-accent-default: rgba(169, 169, 228, 1);
    --color-code-keyword: rgba(207, 166, 234, 1);
    --color-code-string: rgba(143, 208, 174, 1);
    --color-code-number: rgba(240, 178, 122, 1);
    --color-code-function: rgba(143, 184, 240, 1);
    --color-code-tag: rgba(240, 154, 184, 1);
    --color-code-type: rgba(127, 209, 209, 1);
    --color-code-property: rgba(179, 191, 240, 1);
    --color-code-comment: rgba(154, 154, 163, 1);
    --color-code-punctuation: rgba(181, 181, 189, 1);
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
    /* 옆으로 밀어도 화면이 딸려 오지 않게 한다. */
    overflow-x: hidden;
    /* 짧은 화면에서도 스크롤바 자리를 남겨 화면이 옆으로 밀리지 않게 한다. */
    overflow-y: scroll;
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

  /* 누를 때 브라우저가 까는 파란 상자 대신, 누른 것만 살짝 흐려진다. */
  html {
    -webkit-tap-highlight-color: transparent;
  }

  :is(a, button, summary):active {
    opacity: 0.6;
  }

  img {
    -webkit-user-select: none;
    -khtml-user-select: none;
    -moz-user-select: none;
    -o-user-select: none;
    user-select: none;
    -webkit-user-drag: none;
    -khtml-user-drag: none;
    -moz-user-drag: none;
    -o-user-drag: none;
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

const GlobalStyle = function () {
  return <Global styles={style} />;
};

export default GlobalStyle;
