import styled from '@emotion/styled';

import { collapse } from '@/styles/collapse';
import { media } from '@/styles/theme';

export const TocNav = styled.nav<{ faded: boolean }>`
  display: none;

  ${media.desktop} {
    display: block;
    position: fixed;
    top: calc(
      ${props => props.theme.layout.header} + ${props => props.theme.space[48]}
    );
    left: calc(
      50% + ${props => props.theme.layout.content} / 2 +
        ${props => props.theme.space[40]}
    );
    width: ${props => props.theme.layout.toc};
    max-height: calc(100vh - 20rem);
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: none;
    -ms-overflow-style: none;

    &::-webkit-scrollbar {
      display: none;
    }

    opacity: ${props => (props.faded ? 0 : 1)};
    visibility: ${props => (props.faded ? 'hidden' : 'visible')};
    pointer-events: ${props => (props.faded ? 'none' : 'auto')};
    transition:
      opacity ${props => props.theme.transition},
      visibility ${props => props.theme.transition};
  }
`;

export const MobileToc = styled.details`
  ${collapse}
  margin-bottom: ${props => props.theme.space[40]};
  border-top: 0.1rem solid ${props => props.theme.colors.border.subtle};
  border-bottom: 0.1rem solid ${props => props.theme.colors.border.subtle};

  summary {
    display: flex;
    align-items: center;
    gap: ${props => props.theme.space[8]};
    min-height: ${props => props.theme.space[48]};
    list-style: none;
    cursor: pointer;
    color: ${props => props.theme.colors.text.secondary};
    font-weight: 500;

    &::-webkit-details-marker {
      display: none;
    }

    .toc-chevron {
      /* 아래 스크롤 막대(폭 1rem)와 가운데를 맞춘다. */
      margin-right: calc((1rem - 1em) / 2);
      margin-left: auto;
      transition: transform ${props => props.theme.collapseTransition};
    }
  }

  &[open] .toc-chevron {
    transform: rotate(180deg);
  }

  nav {
    max-height: 32rem;
    overflow-y: auto;

    /* 끝에서 튕기거나 바깥 여백이 생기면 왼쪽 줄이 끊겨 보인다. */
    overscroll-behavior: none;

    ::-webkit-scrollbar-track {
      background: none;
    }

    ::-webkit-scrollbar-thumb {
      border-width: 0.3rem;
      background-color: ${props => props.theme.colors.border.default};
    }

    > ul {
      padding-bottom: ${props => props.theme.space[20]};
    }
  }

  a {
    display: flex;
    align-items: center;
    min-height: ${props => props.theme.touchTarget};
    font-size: ${props => props.theme.fontSize.md};
  }
  ${media.desktop} {
    display: none;
  }
`;

export const TocList = styled.ul`
  display: flex;
  flex-direction: column;
  list-style: none;
  border-left: 0.1rem solid ${props => props.theme.colors.border.subtle};
`;

export const TocLink = styled.a<{ depth: number; active: boolean }>`
  display: block;
  margin-left: -0.1rem;
  padding: ${props => props.theme.space[4]} 0 ${props => props.theme.space[4]}
    calc(
      ${props => props.theme.space[16]} + ${props => props.theme.space[12]} *
        ${props => props.depth}
    );
  border-left: 0.2rem solid
    ${props =>
      props.active ? props.theme.colors.accent.default : 'transparent'};
  font-size: ${props => props.theme.fontSize.sm};
  font-weight: ${props => (props.active ? 600 : 400)};
  color: ${props =>
    props.active
      ? props.theme.colors.accent.default
      : props.theme.colors.text.secondary};
  transition:
    color ${props => props.theme.transition},
    border-color ${props => props.theme.transition};

  &:hover {
    color: ${props =>
      props.active
        ? props.theme.colors.accent.default
        : props.theme.colors.text.primary};
  }
`;
