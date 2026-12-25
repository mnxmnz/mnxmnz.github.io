import styled from '@emotion/styled';

import { PostItemWrap } from '@/components/PostList/PostItem.style';

export const BookItem = styled(PostItemWrap)`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.space[20]};

  .gatsby-image-wrapper {
    flex: none;
    border: 0.1rem solid ${props => props.theme.colors.border.subtle};
    border-radius: ${props => props.theme.radius.sm};
  }
`;
