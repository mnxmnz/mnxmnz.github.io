import type { Theme } from '@emotion/react';
import { css } from '@emotion/react';

// <details> 를 부드럽게 여닫는다. 지원하지 않는 브라우저에서는 바로 열린다.
export const collapse = ({ theme }: { theme: Theme }) => css`
  interpolate-size: allow-keywords;

  ::details-content {
    height: 0;
    overflow-y: clip;
    opacity: 0;
  }

  &[open]::details-content {
    height: auto;
    opacity: 1;
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: padding-bottom ${theme.collapseTransition};

    ::details-content {
      transition:
        height ${theme.collapseTransition},
        opacity ${theme.collapseTransition},
        content-visibility ${theme.collapseTransition} allow-discrete;
    }
  }
`;
