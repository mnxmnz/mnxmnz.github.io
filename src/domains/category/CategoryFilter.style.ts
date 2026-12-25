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
    display: inline-grid;
    padding: 0.6rem ${props => props.theme.space[12]};
    background: ${props => props.theme.colors.surface.subtle};
    border-radius: ${props => props.theme.radius.pill};
    transition: color ${props => props.theme.transition};
  }

  /* 선택해서 굵어져도 옆 항목이 밀리지 않게 굵은 글자의 너비를 미리 잡는다. */
  span::after {
    content: attr(data-label);
    height: 0;
    font-weight: 500;
    visibility: hidden;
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
