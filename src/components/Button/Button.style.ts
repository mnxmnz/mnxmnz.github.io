import styled from '@emotion/styled';
import { Link } from 'gatsby';

export const ButtonLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: ${props => props.theme.touchTarget};
  padding: 0 ${props => props.theme.space[16]};
  border: 0.1rem solid ${props => props.theme.colors.border.default};
  border-radius: ${props => props.theme.radius.md};
  font-weight: 500;
  transition:
    color ${props => props.theme.transition},
    border-color ${props => props.theme.transition};

  :hover {
    border-color: ${props => props.theme.colors.accent.default};
    color: ${props => props.theme.colors.accent.default};
  }
`;
