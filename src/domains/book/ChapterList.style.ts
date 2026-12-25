import styled from '@emotion/styled';
import { Link } from 'gatsby';

export const ChapterItem = styled(Link)`
  display: block;
  padding: ${props => props.theme.space[16]} 0;
  border-bottom: 0.1rem solid ${props => props.theme.colors.border.subtle};
  font-weight: 500;

  :hover {
    color: ${props => props.theme.colors.accent.default};
  }

  :first-of-type {
    padding-top: 0;
  }

  :last-of-type {
    padding-bottom: 0;
    border-bottom: none;
  }
`;
