import styled from '@emotion/styled';

export const NotFoundWrap = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
`;

export const Code = styled.p`
  margin-bottom: ${props => props.theme.space[4]};
  color: ${props => props.theme.colors.text.secondary};
`;

export const Message = styled.h1`
  margin-bottom: ${props => props.theme.space[24]};
  font-size: ${props => props.theme.fontSize.lg};
  font-weight: 500;
  line-height: ${props => props.theme.lineHeight.tight};
`;

export const FeedbackLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: ${props => props.theme.touchTarget};
  font-size: ${props => props.theme.fontSize.sm};
  color: ${props => props.theme.colors.text.secondary};
  text-decoration: underline;
  text-underline-offset: 0.3rem;

  :hover {
    color: ${props => props.theme.colors.text.primary};
  }
`;
