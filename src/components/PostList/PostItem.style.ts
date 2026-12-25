import styled from '@emotion/styled';
import { Link } from 'gatsby';

export const PostItemWrap = styled(Link)`
  display: block;
  margin-bottom: ${props => props.theme.space[32]};
  padding-bottom: ${props => props.theme.space[32]};
  border-bottom: 0.1rem solid ${props => props.theme.colors.border.subtle};

  :hover h2 {
    color: ${props => props.theme.colors.accent.default};
  }

  :last-of-type {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
  }
`;

export const CardTitle = styled.h2`
  margin-bottom: ${props => props.theme.space[8]};
  font-size: ${props => props.theme.fontSize.lg};
  font-weight: 500;
  line-height: ${props => props.theme.lineHeight.tight};
  transition: color ${props => props.theme.transition};
`;

export const CardSummary = styled.p`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  margin-bottom: ${props => props.theme.space[16]};
`;
