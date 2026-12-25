import type { HeadFC } from 'gatsby';
import { graphql } from 'gatsby';
import React, { useRef } from 'react';

import SEO from '@/components/Layout/SEO';
import PrevNextNav from '@/components/PrevNextNav/PrevNextNav';
import Markdown from '@/domains/post/Content';
import DescriptionData from '@/domains/post/Description';
import LatestPosts from '@/domains/post/LatestPosts';
import Toc from '@/domains/post/Toc';
import type { PostTemplateProps } from '@/typings/typings';

function PostTemplate({
  data: { post, relatedPosts, latestPosts },
  pageContext: { prev, next },
}: Readonly<PostTemplateProps>) {
  const contentRef = useRef<HTMLDivElement>(null);
  const { fields, frontmatter, html, timeToRead } = post;
  const { title, date, category } = frontmatter;

  const hasRelatedPosts = relatedPosts.edges.length > 0;
  const posts = hasRelatedPosts ? relatedPosts.edges : latestPosts.edges;

  return (
    <>
      <DescriptionData
        title={title}
        date={date}
        category={category}
        time={timeToRead}
      />
      <Toc key={fields.slug} contentRef={contentRef} />
      <Markdown html={html} contentRef={contentRef} />
      <PrevNextNav prev={prev} next={next} />
      <LatestPosts
        posts={posts}
        category={hasRelatedPosts ? category : undefined}
      />
    </>
  );
}

export const Head: HeadFC<PostTemplateProps['data']> = ({ data, location }) => {
  const { frontmatter } = data.post;

  return (
    <SEO
      title={frontmatter.title}
      description={frontmatter.summary}
      image={frontmatter.thumbnail.publicURL}
      pathname={location.pathname}
      article
      date={frontmatter.date}
      category={frontmatter.category}
    />
  );
};

export const profileQuery = graphql`
  query Post($slug: String, $category: String) {
    post: markdownRemark(fields: { slug: { eq: $slug } }) {
      fields {
        slug
      }
      html
      timeToRead
      frontmatter {
        title
        summary
        date(formatString: "YYYY-MM-DD")
        category
        thumbnail {
          publicURL
        }
      }
    }
    relatedPosts: allMarkdownRemark(
      sort: { frontmatter: { date: DESC } }
      filter: {
        frontmatter: { category: { eq: $category } }
        fields: { slug: { ne: $slug }, kind: { eq: "post" } }
      }
      limit: 3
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
    latestPosts: allMarkdownRemark(
      sort: { frontmatter: { date: DESC } }
      filter: { fields: { slug: { ne: $slug }, kind: { eq: "post" } } }
      limit: 3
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

export default PostTemplate;
