import styled from '@emotion/styled';

import { media } from '@/styles/theme';

export const LayoutWrap = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
`;

// 헤더, 본문, 푸터가 같은 선에서 시작하도록 함께 쓴다.
export const Container = styled.div`
  width: 100%;
  max-width: calc(
    ${props => props.theme.layout.content} + ${props => props.theme.space[40]}
  );
  margin: 0 auto;
  padding: 0 ${props => props.theme.space[20]};
`;

export const Main = styled(Container.withComponent('main'))`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding-top: calc(
    ${props => props.theme.layout.header} + ${props => props.theme.space[48]}
  );

  ${media.mobile} {
    padding-top: calc(
      ${props => props.theme.layout.header} + ${props => props.theme.space[40]}
    );
  }
`;
