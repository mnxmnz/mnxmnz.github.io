import styled from '@emotion/styled';

export const ToggleButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: ${props => props.theme.touchTarget};
  font-size: ${props => props.theme.fontSize.md};
  color: ${props => props.theme.colors.text.secondary};
  cursor: pointer;

  :hover {
    color: ${props => props.theme.colors.text.primary};
  }

  .theme-icon-dark {
    display: none;
  }

  html[data-theme='dark'] & {
    .theme-icon-light {
      display: none;
    }

    .theme-icon-dark {
      display: inline;
    }
  }
`;
