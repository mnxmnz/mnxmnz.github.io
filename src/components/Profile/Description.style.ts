import styled from '@emotion/styled';

export const Introduce = styled.p`
  margin-bottom: ${props => props.theme.space[12]};
  color: ${props => props.theme.colors.text.secondary};
`;

export const Contact = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.space[4]} ${props => props.theme.space[16]};
  color: ${props => props.theme.colors.text.secondary};

  a:hover {
    color: ${props => props.theme.colors.text.primary};
  }
`;
