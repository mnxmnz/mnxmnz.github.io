import { Link } from 'gatsby';
import React from 'react';

import { Label } from '@/components/Label/Label.style';
import PostItemList from '@/components/PostList/PostItemList';
import { PostItemListProps } from '@/typings/typings';
import { getCategoryPath } from '@/utils/getCategoryPath';

type LatestPostsProps = PostItemListProps & {
  category?: string;
};

function LatestPosts({ posts, category }: LatestPostsProps) {
  return (
    <section>
      <Label>
        {category ? (
          <Link to={getCategoryPath(category)}>
            {category} 카테고리의 다른 글
          </Link>
        ) : (
          '최신 글'
        )}
      </Label>
      <PostItemList posts={posts} />
    </section>
  );
}

export default LatestPosts;
