import React from 'react';

import { Contact, Introduce } from './Description.style';

import { Title } from '@/components/PageTitle/PageTitle.style';

function Description() {
  return (
    <div>
      <Title>김민지</Title>
      <Introduce>
        안녕하세요 👋 개발자 김민지입니다. 방문해 주셔서 감사합니다.
      </Introduce>
      <Contact>
        <a href="mailto:minzidev@gmail.com">Email</a>
        <a
          href="https://github.com/mnxmnz"
          target="_blank"
          rel="noreferrer noopener"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/dev-mnxmnz"
          target="_blank"
          rel="noreferrer noopener"
        >
          LinkedIn
        </a>
      </Contact>
    </div>
  );
}

export default Description;
