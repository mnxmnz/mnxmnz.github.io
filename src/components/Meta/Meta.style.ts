import styled from '@emotion/styled';

export const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.space[4]} ${props => props.theme.space[12]};
  color: ${props => props.theme.colors.text.secondary};
  font-size: ${props => props.theme.fontSize.sm};

  a {
    color: ${props => props.theme.colors.accent.default};

    :hover {
      text-decoration: underline;
      text-underline-offset: 0.3rem;
    }
  }
`;

export const Eyebrow = styled(Meta)`
  margin-bottom: ${props => props.theme.space[8]};
`;
