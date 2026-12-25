import { HeadFC, graphql } from 'gatsby';
import React from 'react';

import { Label } from '@/components/Label/Label.style';
import SEO from '@/components/Layout/SEO';
import PostItemList from '@/components/PostList/PostItemList';
import CategoryFilter from '@/domains/category/CategoryFilter';
import usePostCategories from '@/hooks/usePostCategories';
import { IndexProps } from '@/typings/typings';

function IndexPage({
  data: {
    posts: { edges },
  },
}: IndexProps) {
  return (
    <>
      <Label as="h1">Posts</Label>
      <CategoryFilter allPath="/" categories={usePostCategories()} />
      <PostItemList posts={edges} />
    </>
  );
}

export const Head: HeadFC = ({ location }) => (
  <SEO pathname={location.pathname} />
);

export const indexQuery = graphql`
  {
    posts: allMarkdownRemark(
      filter: { fields: { kind: { eq: "post" } } }
      sort: { frontmatter: { date: DESC } }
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
            category
            date(formatString: "YYYY-MM-DD")
          }
        }
      }
    }
  }
`;

export default IndexPage;
