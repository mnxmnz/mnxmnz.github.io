import React from 'react';

import Footer from './Footer';
import Header from './Header';
import { LayoutWrap, Main } from './Layout.style';

import GlobalStyle from '@/styles/GlobalStyle';

function Layout({
  children,
  section,
}: Readonly<{
  children: React.ReactNode;
  section?: string | undefined;
}>) {
  return (
    <LayoutWrap>
      <GlobalStyle />
      <Header section={section} />
      <Main>{children}</Main>
      <Footer />
    </LayoutWrap>
  );
}

export default Layout;
