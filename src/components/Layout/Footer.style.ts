import styled from '@emotion/styled';

import { Container } from './Layout.style';

import { media } from '@/styles/theme';

export const FooterWrap = styled(Container.withComponent('footer'))`
  margin-top: ${props => props.theme.space[96]};

  ${media.mobile} {
    margin-top: ${props => props.theme.space[80]};
  }
`;

export const Contents = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: ${props => props.theme.space[8]} ${props => props.theme.space[24]};
  padding-bottom: ${props => props.theme.space[40]};
  font-size: ${props => props.theme.fontSize.sm};
  color: ${props => props.theme.colors.text.secondary};
`;

export const Links = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.space[8]} ${props => props.theme.space[16]};

  a:hover {
    color: ${props => props.theme.colors.text.primary};
  }
`;
