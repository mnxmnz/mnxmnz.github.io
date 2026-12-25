import React from 'react';

import { Contents, FooterWrap, Links } from './Footer.style';

import {
  BOOKS_URL,
  COPYRIGHT,
  FEEDBACK_URL,
  RSS_URL,
} from '@/constants/constants';

function Footer() {
  return (
    <FooterWrap>
      <Contents>
        <span>{COPYRIGHT}</span>
        <Links aria-label="블로그 링크">
          <a href={RSS_URL}>RSS</a>
          <a href={BOOKS_URL} target="_blank" rel="noreferrer noopener">
            Books
          </a>
          <a href={FEEDBACK_URL} target="_blank" rel="noreferrer noopener">
            Feedback
          </a>
        </Links>
      </Contents>
    </FooterWrap>
  );
}

export default Footer;
