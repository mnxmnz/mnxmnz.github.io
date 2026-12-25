import { Link } from 'gatsby';
import React from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

import { NavWrap } from './PrevNextNav.style';

import { LinkProps } from '@/typings/typings';

function PrevNextNav({ prev, next }: { prev?: LinkProps; next?: LinkProps }) {
  return (
    <NavWrap aria-label="이전 글, 다음 글">
      {prev && (
        <Link to={prev.to} rel="prev">
          <span>
            <FiChevronLeft aria-hidden="true" />
            이전 글
          </span>
          {prev.title}
        </Link>
      )}
      {next && (
        <Link to={next.to} rel="next">
          <span>
            다음 글
            <FiChevronRight aria-hidden="true" />
          </span>
          {next.title}
        </Link>
      )}
    </NavWrap>
  );
}

export default PrevNextNav;
