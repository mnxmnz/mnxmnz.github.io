import styled from '@emotion/styled';

export const Label = styled.h2`
  margin-bottom: ${props => props.theme.space[20]};
  font-size: ${props => props.theme.fontSize.md};
  font-weight: 500;
  color: ${props => props.theme.colors.text.secondary};

  span {
    margin-left: ${props => props.theme.space[12]};
    font-weight: 400;
  }

  a:hover {
    color: ${props => props.theme.colors.accent.default};
  }
`;
