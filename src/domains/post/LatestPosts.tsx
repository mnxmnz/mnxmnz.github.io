import { Link } from 'gatsby';
import React from 'react';

import { Label } from '@/components/Label/Label.style';
import PostItemList from '@/components/PostList/PostItemList';
import type { PostItemListProps } from '@/typings/typings';
import { getCategoryPath } from '@/utils/getCategoryPath';

type LatestPostsProps = PostItemListProps & {
  category?: string | undefined;
};

function LatestPosts({ posts, category }: Readonly<LatestPostsProps>) {
  return (
    <section>
      <Label>
        {category === undefined ? (
          '최신 글'
        ) : (
          <Link to={getCategoryPath(category)}>
            {category} 카테고리의 다른 글
          </Link>
        )}
      </Label>
      <PostItemList posts={posts} />
    </section>
  );
}

export default LatestPosts;
