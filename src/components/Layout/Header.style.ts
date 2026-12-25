import styled from '@emotion/styled';
import { Link } from 'gatsby';

import { Container } from './Layout.style';

import { media } from '@/styles/theme';

export const HeaderWrap = styled.header`
  position: fixed;
  top: 0;
  z-index: 1000;
  width: 100%;
  background: ${props => props.theme.colors.surface.glass};
  backdrop-filter: blur(1rem);
`;

export const Nav = styled(Container.withComponent('nav'))`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: ${props => props.theme.layout.header};
`;

export const Logo = styled(Link)`
  display: flex;
  align-items: center;
  min-height: ${props => props.theme.touchTarget};
  color: ${props => props.theme.colors.accent.default};
`;

export const NavItem = styled.div`
  display: flex;
  align-items: center;
  margin-right: -${props => props.theme.space[12]};

  > * {
    padding: 0 ${props => props.theme.space[12]};
  }

  ${media.mobile} {
    margin-right: -${props => props.theme.space[8]};

    > * {
      padding: 0 ${props => props.theme.space[8]};
    }
  }
`;

export const NavContents = styled(Link)`
  display: flex;
  align-items: center;
  min-height: ${props => props.theme.touchTarget};
  font-size: ${props => props.theme.fontSize.md};
  color: ${props => props.theme.colors.text.secondary};

  :hover,
  &[aria-current] {
    color: ${props => props.theme.colors.text.primary};
  }

  &[aria-current] {
    font-weight: 500;
  }
`;
