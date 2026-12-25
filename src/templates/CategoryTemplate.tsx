import type { HeadFC } from 'gatsby';
import { graphql } from 'gatsby';
import React from 'react';

import { Label } from '@/components/Label/Label.style';
import SEO from '@/components/Layout/SEO';
import PostItemList from '@/components/PostList/PostItemList';
import CategoryFilter from '@/domains/category/CategoryFilter';
import usePostCategories from '@/hooks/usePostCategories';
import type { CategoryTemplateProps } from '@/typings/typings';

function CategoryTemplate({
  data: { posts },
  pageContext: { category },
}: Readonly<CategoryTemplateProps>) {
  return (
    <>
      <Label as="h1">Posts</Label>
      <CategoryFilter
        allPath="/"
        categories={usePostCategories()}
        current={category}
      />
      <PostItemList posts={posts.edges} />
    </>
  );
}

export const Head: HeadFC<
  CategoryTemplateProps['data'],
  CategoryTemplateProps['pageContext']
> = ({ pageContext, location }) => (
  <SEO
    title={pageContext.category}
    description={`${pageContext.category} 카테고리의 글 목록입니다.`}
    pathname={location.pathname}
  />
);

export const categoryListQuery = graphql`
  query Category($category: String) {
    posts: allMarkdownRemark(
      sort: { frontmatter: { date: DESC } }
      filter: {
        fields: { kind: { eq: "post" } }
        frontmatter: { category: { eq: $category } }
      }
    ) {
      edges {
        node {
          id
          fields {
            slug
          }
          timeToRead
          frontmatter {
            title
            summary
            date(formatString: "YYYY-MM-DD")
          }
        }
      }
    }
  }
`;

export default CategoryTemplate;
