import React from 'react';

function PostInfo({ date, time }: { date: string; time: number }) {
  return (
    <>
      <time dateTime={date}>{date.replace(/-/g, '.')}</time>
      <span>{time} min read</span>
    </>
  );
}

export default PostInfo;
