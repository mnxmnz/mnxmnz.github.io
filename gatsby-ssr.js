import { ThemeProvider } from '@emotion/react';
import React from 'react';

import Layout from './src/components/Layout/Layout';
import { theme } from './src/styles/theme';

/** @type {import('gatsby').GatsbySSR['wrapRootElement']} */
export const wrapRootElement = ({ element }) => (
  <ThemeProvider theme={theme}>{element}</ThemeProvider>
);

/** @type {import('gatsby').GatsbySSR<Record<string, unknown>, { section?: string }>['wrapPageElement']} */
export const wrapPageElement = ({ element, props }) => (
  <Layout section={props.pageContext.section}>{element}</Layout>
);

/** @type {import('gatsby').GatsbySSR['onRenderBody']} */
export const onRenderBody = ({
  setHtmlAttributes,
  setHeadComponents,
  setPreBodyComponents,
}) => {
  setHtmlAttributes({ lang: 'ko' });

  setHeadComponents([
    <link
      key="preconnect-jsdelivr"
      rel="preconnect"
      href="https://cdn.jsdelivr.net"
      crossOrigin="anonymous"
    />,
    <link
      key="pretendard-font"
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.6/dist/web/variable/pretendardvariable-dynamic-subset.css"
    />,
    <link
      key="favicon-svg"
      rel="icon"
      href="/favicon.svg"
      type="image/svg+xml"
    />,
    <link
      key="apple-touch-icon"
      rel="apple-touch-icon"
      href="/apple-touch-icon.png"
    />,
    // GlobalStyle의 --color-surface-default와 같은 값이어야 한다.
    <meta
      key="theme-color-light"
      name="theme-color"
      media="(prefers-color-scheme: light)"
      content="#ffffff"
    />,
    <meta
      key="theme-color-dark"
      name="theme-color"
      media="(prefers-color-scheme: dark)"
      content="#1a1a1e"
    />,
    <meta
      key="naver-site-verification"
      name="naver-site-verification"
      content="2cc40621eb11418be5791db057b14a2d2cc2800c"
    />,
  ]);

  setPreBodyComponents([
    <script
      key="theme-init"
      dangerouslySetInnerHTML={{
        __html:
          "(function(){try{var s=localStorage.getItem('theme');var t=s||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();",
      }}
    />,
  ]);
};
