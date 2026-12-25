import styled from '@emotion/styled';

import { media } from '@/styles/theme';

export const NavWrap = styled.nav`
  display: flex;
  gap: ${props => props.theme.space[12]};
  font-size: ${props => props.theme.fontSize.md};
  font-weight: 500;

  :not(:last-child) {
    margin-bottom: ${props => props.theme.space[64]};
  }

  a {
    flex: 1 1 0;
    min-width: 0;
    padding: ${props => props.theme.space[20]};
    border: 0.1rem solid ${props => props.theme.colors.border.subtle};
    border-radius: ${props => props.theme.radius.md};
    text-wrap: balance;

    ${media.mobile} {
      padding: ${props => props.theme.space[20]}
        ${props => props.theme.space[16]};
    }

    :hover {
      color: ${props => props.theme.colors.accent.default};
    }
  }

  a[rel='next'] {
    text-align: right;

    span {
      justify-content: flex-end;
    }
  }

  span {
    display: flex;
    align-items: center;
    gap: ${props => props.theme.space[4]};
    margin-bottom: ${props => props.theme.space[8]};
    font-size: ${props => props.theme.fontSize.sm};
    font-weight: 400;
    color: ${props => props.theme.colors.text.secondary};
  }

  /* 아이콘 안쪽 여백만큼 당겨서 제목 끝과 줄을 맞춘다. */
  a[rel='prev'] svg {
    margin-left: -0.3em;
  }

  a[rel='next'] svg {
    margin-right: -0.3em;
  }
`;
