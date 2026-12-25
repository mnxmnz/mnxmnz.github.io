import React from 'react';

import PostItem from './PostItem';

import type { PostItemListProps } from '@/typings/typings';

function PostItemList({ posts }: Readonly<PostItemListProps>) {
  return (
    <div>
      {posts.map(({ node: { id, fields, timeToRead, frontmatter } }) => (
        <PostItem
          {...frontmatter}
          link={fields.slug}
          key={id}
          time={timeToRead}
        />
      ))}
    </div>
  );
}

export default PostItemList;
