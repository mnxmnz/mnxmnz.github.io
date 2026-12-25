import React from 'react';

import PostItem from './PostItem';

import { ContentProps, PostItemListProps } from '@/typings/typings';

function PostItemList({ posts }: PostItemListProps) {
  return (
    <div>
      {posts.map(
        ({
          node: {
            id,
            fields: { slug },
            timeToRead,
            frontmatter,
          },
        }: ContentProps) => (
          <PostItem {...frontmatter} link={slug} key={id} time={timeToRead} />
        ),
      )}
    </div>
  );
}

export default PostItemList;
