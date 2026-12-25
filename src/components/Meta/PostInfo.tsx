import React from 'react';

function PostInfo({ date, time }: Readonly<{ date: string; time: number }>) {
  return (
    <>
      <time dateTime={date}>{date.replaceAll('-', '.')}</time>
      <span>{time} min read</span>
    </>
  );
}

export default PostInfo;
