import { Theme, css } from '@emotion/react';

// <details> 를 부드럽게 여닫는다. height: auto 전환은 Safari와 Firefox가 지원하지 않아 그리드 행 크기를 바꾼다.
export const collapse = ({ theme }: { theme: Theme }) => css`
  display: grid;
  grid-template-rows: auto 0fr;
  grid-template-columns: minmax(0, 1fr);

  &[open] {
    grid-template-rows: auto 1fr;
  }

  ::details-content {
    min-height: 0;
    overflow-y: clip;
    opacity: 0;
  }

  &[open]::details-content {
    opacity: 1;
  }

  @media (prefers-reduced-motion: no-preference) {
    transition:
      grid-template-rows ${theme.collapseTransition},
      padding-bottom ${theme.collapseTransition};

    ::details-content {
      transition:
        opacity ${theme.collapseTransition},
        content-visibility ${theme.collapseTransition} allow-discrete;
    }

    /* Safari와 Firefox는 닫는 순간 content-visibility로 내용을 바로 숨겨서, visibility로 숨긴다. */
    @supports (font: -apple-system-body) or (-moz-appearance: none) {
      ::details-content {
        content-visibility: visible;
        visibility: hidden;
        transition:
          opacity ${theme.collapseTransition},
          visibility ${theme.collapseTransition};
      }

      &[open]::details-content {
        visibility: visible;
      }
    }
  }
`;
