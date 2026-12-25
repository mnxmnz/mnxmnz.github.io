import React from 'react';

import { Code, FeedbackLink, Message, NotFoundWrap } from './NotFound.style';

import { ButtonLink } from '@/components/Button/Button.style';
import { FEEDBACK_URL } from '@/constants/constants';

function NotFound() {
  return (
    <NotFoundWrap>
      <Code>404</Code>
      <Message>찾을 수 없는 페이지입니다</Message>
      <ButtonLink to="/">홈으로 가기</ButtonLink>
      <FeedbackLink
        href={FEEDBACK_URL}
        target="_blank"
        rel="noreferrer noopener"
      >
        피드백하기
      </FeedbackLink>
    </NotFoundWrap>
  );
}

export default NotFound;
