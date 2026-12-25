import styled from '@emotion/styled';

export const TitleWrap = styled.div`
  margin-bottom: ${props => props.theme.space[40]};
`;

export const Title = styled.h1`
  margin-bottom: ${props => props.theme.space[12]};
  font-size: ${props => props.theme.fontSize.h1};
  font-weight: 600;
  line-height: ${props => props.theme.lineHeight.tight};
  letter-spacing: -0.02em;
`;
