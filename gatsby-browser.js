import { ThemeProvider } from '@emotion/react';
import React from 'react';

import Layout from './src/components/Layout/Layout';
import { theme } from './src/styles/theme';

export const wrapRootElement = ({ element }) => (
  <ThemeProvider theme={theme}>{element}</ThemeProvider>
);

export const wrapPageElement = ({ element, props }) => (
  <Layout section={props.pageContext.section}>{element}</Layout>
);
