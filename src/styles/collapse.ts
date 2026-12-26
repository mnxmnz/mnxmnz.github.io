import type { Theme } from '@emotion/react';
import { css } from '@emotion/react';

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
