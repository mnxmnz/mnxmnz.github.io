import React from 'react';

import { HeaderWrap, Logo, Nav, NavContents, NavItem } from './Header.style';
import Wordmark from './Wordmark';

import ThemeToggle from '@/components/ThemeToggle/ThemeToggle';
import { NAV_LINK_ITEMS } from '@/constants/constants';

function Header({ section }: Readonly<{ section?: string | undefined }>) {
  return (
    <HeaderWrap>
      <Nav>
        <Logo to="/" aria-label="mnz 홈으로 이동">
          <Wordmark />
        </Logo>
        <NavItem>
          {NAV_LINK_ITEMS.map(item => (
            <NavContents
              key={item.title}
              to={item.url}
              {...(item.url === section && { 'aria-current': true })}
            >
              {item.title}
            </NavContents>
          ))}
          <ThemeToggle />
        </NavItem>
      </Nav>
    </HeaderWrap>
  );
}

export default Header;
