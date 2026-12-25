import styled from '@emotion/styled';
import { Link } from 'gatsby';

export const FilterWrap = styled.nav`
  display: flex;
  flex-wrap: wrap;
  column-gap: ${props => props.theme.space[8]};
  margin-bottom: ${props => props.theme.space[24]};
`;

export const FilterItem = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: ${props => props.theme.space[40]};
  font-size: ${props => props.theme.fontSize.sm};
  color: ${props => props.theme.colors.text.secondary};

  span {
    padding: 0.6rem ${props => props.theme.space[12]};
    background: ${props => props.theme.colors.surface.subtle};
    border-radius: ${props => props.theme.radius.pill};
    transition: color ${props => props.theme.transition};
  }

  :hover {
    color: ${props => props.theme.colors.text.primary};
  }

  &[aria-current='page'] {
    font-weight: 500;
    color: ${props => props.theme.colors.accent.default};

    span {
      background: ${props => props.theme.colors.surface.accent};
    }
  }
`;
