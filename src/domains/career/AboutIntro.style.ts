import styled from '@emotion/styled';

export const IntroSection = styled.section`
  margin-bottom: ${props => props.theme.space[64]};

  p {
    margin-bottom: ${props => props.theme.space[24]};
    font-size: ${props => props.theme.fontSize.body};
    line-height: ${props => props.theme.lineHeight.body};
  }

  p:last-child {
    margin-bottom: 0;
  }
`;
