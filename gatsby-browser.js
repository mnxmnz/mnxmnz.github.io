import { ThemeProvider } from '@emotion/react';
import React from 'react';

import Layout from './src/components/Layout/Layout';
import { theme } from './src/styles/theme';

/** @type {import('gatsby').GatsbyBrowser['wrapRootElement']} */
export const wrapRootElement = ({ element }) => (
  <ThemeProvider theme={theme}>{element}</ThemeProvider>
);

/** @type {import('gatsby').GatsbyBrowser<Record<string, unknown>, { section?: string }>['wrapPageElement']} */
export const wrapPageElement = ({ element, props }) => (
  <Layout section={props.pageContext.section}>{element}</Layout>
);
