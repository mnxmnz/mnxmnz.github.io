import styled from '@emotion/styled';

import { collapse } from '@/styles/collapse';

const BOX =
  ':is(table, details, aside, blockquote, .gatsby-highlight, p:has(> img), p:has(> .gatsby-resp-image-wrapper))';

export const StContent = styled.div`
  margin-bottom: ${props => props.theme.space[64]};
  -webkit-text-size-adjust: 100%;
  font-size: ${props => props.theme.fontSize.body};
  line-height: ${props => props.theme.lineHeight.body};

  h2,
  h3,
  h4 {
    margin-bottom: ${props => props.theme.space[20]};
    font-weight: 600;
    line-height: ${props => props.theme.lineHeight.tight};
    scroll-margin-top: 10rem;
  }

  h2 {
    margin-top: ${props => props.theme.space[64]};
    font-size: ${props => props.theme.fontSize.h2};
  }

  h3 {
    margin-top: ${props => props.theme.space[48]};
    font-size: ${props => props.theme.fontSize.h3};
  }

  h4 {
    margin-top: ${props => props.theme.space[40]};
    font-size: ${props => props.theme.fontSize.body};
  }

  h2 + h3,
  h3 + h4 {
    margin-top: 0;
  }

  p,
  ul,
  ol {
    margin-bottom: ${props => props.theme.space[24]};
  }

  & ${BOX} {
    margin-top: ${props => props.theme.space[24]};
    margin-bottom: ${props => props.theme.space[24]};
  }

  /* 글자는 줄 높이만큼 여백이 더 보이므로, 상자끼리는 더 띄워 눈에 보이는 간격을 맞춘다. */
  & ${BOX} + ${BOX} {
    margin-top: ${props => props.theme.space[32]};
  }

  && > :first-child {
    margin-top: 0;
  }

  && > :last-child {
    margin-bottom: 0;
  }

  /* 글 제목 바로 아래에서는 다른 h2보다 덜 띄운다. */
  && > h2:first-child {
    margin-top: ${props => props.theme.space[16]};
  }

  ul,
  ol {
    padding-left: ${props => props.theme.space[24]};
  }

  ul {
    list-style-type: disc;
  }

  ul ul {
    list-style-type: circle;
  }

  ul ul ul {
    list-style-type: square;
  }

  ol {
    list-style-type: decimal;
  }

  li,
  li p,
  li ul,
  li ol {
    margin-bottom: ${props => props.theme.space[4]};
  }

  blockquote {
    padding: ${props => props.theme.space[12]} ${props => props.theme.space[20]};
    border-left: 0.4rem solid ${props => props.theme.colors.accent.default};
    background: ${props => props.theme.colors.surface.subtle};

    p {
      margin-bottom: ${props => props.theme.space[8]};
    }
  }

  details,
  aside {
    padding: ${props => props.theme.space[16]} ${props => props.theme.space[20]};
    border-radius: ${props => props.theme.radius.md};
    background: ${props => props.theme.colors.surface.accent};
  }

  details {
    ${collapse}
    padding-top: 0;
    padding-bottom: 0;

    &[open] {
      padding-bottom: ${props => props.theme.space[16]};
    }

    summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: ${props => props.theme.space[8]};
      padding: ${props => props.theme.space[12]} 0;
      list-style: none;
      cursor: pointer;
      font-weight: 600;

      ::-webkit-details-marker {
        display: none;
      }

      /* 모바일 목차의 화살표(FiChevronDown)와 같은 모양이다. */
      ::after {
        content: '';
        flex: none;
        width: 1em;
        height: 1em;
        background: ${props => props.theme.colors.text.secondary};
        mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")
          center / contain no-repeat;
        transition: transform ${props => props.theme.collapseTransition};
      }
    }

    &[open] summary::after {
      transform: rotate(180deg);
    }

    blockquote {
      background: none;
    }
  }

  blockquote,
  details,
  aside,
  li {
    > :first-child {
      margin-top: 0;
    }

    > :last-child {
      margin-bottom: 0;
    }
  }

  hr {
    margin: ${props => props.theme.space[40]} 0;
    border-top: 0.1rem solid ${props => props.theme.colors.border.subtle};
  }

  a {
    color: ${props => props.theme.colors.accent.default};
    text-decoration: underline;
    text-decoration-thickness: 0.1rem;
    text-underline-offset: 0.3rem;

    :hover {
      text-decoration-thickness: 0.2rem;
    }
  }

  strong {
    font-weight: 600;
  }

  img {
    width: 100%;
    border-radius: ${props => props.theme.radius.md};
  }

  /* 이미지 설명으로 쓰는 태그라 앞 이미지에 붙인다. */
  em {
    display: block;
    margin-top: -${props => props.theme.space[16]};
    font-size: ${props => props.theme.fontSize.sm};
    color: ${props => props.theme.colors.text.secondary};
    text-align: center;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: ${props => props.theme.fontSize.md};
  }

  th,
  td {
    padding: ${props => props.theme.space[8]} ${props => props.theme.space[12]};
    border: 0.1rem solid ${props => props.theme.colors.border.default};
  }

  th {
    font-weight: 600;
    background: ${props => props.theme.colors.surface.subtle};
  }

  code {
    padding: ${props => props.theme.space[4]};
    border-radius: ${props => props.theme.radius.sm};
    background: ${props => props.theme.colors.surface.subtle};
    font-family: ${props => props.theme.fontFamily.mono};
    font-size: ${props => props.theme.fontSize.sm};
  }

  .gatsby-highlight {
    position: relative;
    border: 0.1rem solid ${props => props.theme.colors.border.subtle};
    border-radius: ${props => props.theme.radius.md};
    background: ${props => props.theme.colors.surface.code};
    font-size: ${props => props.theme.fontSize.sm};
    overflow: hidden;

    ::before {
      content: attr(data-language);
      display: flex;
      align-items: center;
      height: ${props => props.theme.space[32]};
      margin-top: ${props => props.theme.space[4]};
      padding-left: ${props => props.theme.space[20]};
      color: ${props => props.theme.colors.text.secondary};
    }

    &[data-language='text']::before {
      content: '';
    }

    pre {
      padding: 0 ${props => props.theme.space[20]}
        ${props => props.theme.space[16]};
      overflow-x: auto;

      ::-webkit-scrollbar {
        height: ${props => props.theme.space[12]};
      }

      ::-webkit-scrollbar-track {
        margin: 0 ${props => props.theme.space[16]};
        background: none;
      }

      /* 투명한 테두리만큼 안쪽으로 들어와 막대 양 끝이 코드와 나란해진다. */
      ::-webkit-scrollbar-thumb {
        border-width: ${props => props.theme.space[4]};
        background-color: ${props => props.theme.colors.border.default};
      }

      ::-webkit-scrollbar-thumb:hover {
        background-color: ${props => props.theme.colors.text.secondary};
      }

      /* Firefox는 위 선택자를 지원하지 않는다. */
      @supports not selector(::-webkit-scrollbar) {
        scrollbar-width: thin;
        scrollbar-color: ${props => props.theme.colors.border.default}
          transparent;
      }
    }

    code {
      padding: 0;
      background: none;
    }

    button {
      position: absolute;
      top: ${props => props.theme.space[4]};
      right: ${props => props.theme.space[4]};
      display: grid;
      place-items: center;
      width: ${props => props.theme.touchTarget};
      height: ${props => props.theme.space[32]};
      font-size: ${props => props.theme.fontSize.md};
      color: ${props => props.theme.colors.text.secondary};
      cursor: pointer;

      :hover {
        color: ${props => props.theme.colors.text.primary};
      }

      &[data-copied='true'] {
        color: ${props => props.theme.colors.accent.default};
      }

      :focus-visible {
        outline-offset: -0.4rem;
      }
    }
  }
`;
