import styled from '@emotion/styled';
import { GatsbyImage } from 'gatsby-plugin-image';

export const Img = styled(GatsbyImage)`
  flex: none;
  width: 9.6rem;
  height: 9.6rem;
  border-radius: ${props => props.theme.radius.pill};
  isolation: isolate;
`;
