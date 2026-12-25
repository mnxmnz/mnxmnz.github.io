import React from 'react';

import { CardSummary, CardTitle, PostItemWrap } from './PostItem.style';

import { Eyebrow, Meta } from '@/components/Meta/Meta.style';
import PostInfo from '@/components/Meta/PostInfo';
import type { PostItemProps } from '@/typings/typings';

function PostItem({
  title,
  date,
  summary,
  link,
  time,
  category,
}: PostItemProps) {
  const ariaLabel = category
    ? `${category} 카테고리의 ${title} 포스트 읽기, ${date}, 읽는 시간 ${time}분`
    : `${title} 포스트 읽기, ${date}, 읽는 시간 ${time}분`;

  return (
    <PostItemWrap to={link} aria-label={ariaLabel}>
      {category && <Eyebrow>{category}</Eyebrow>}
      <CardTitle>{title}</CardTitle>
      <CardSummary>{summary}</CardSummary>
      <Meta>
        <PostInfo date={date} time={time} />
      </Meta>
    </PostItemWrap>
  );
}

export default PostItem;
