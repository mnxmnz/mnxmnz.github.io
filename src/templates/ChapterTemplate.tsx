import { HeadFC, graphql } from 'gatsby';
import React from 'react';

import SEO from '@/components/Layout/SEO';
import PageTitle from '@/components/PageTitle/PageTitle';
import PrevNextNav from '@/components/PrevNextNav/PrevNextNav';
import Markdown from '@/domains/post/Content';
import Toc from '@/domains/post/Toc';
import { ChapterTemplateProps } from '@/typings/typings';

function ChapterTemplate({
  data: { chapter, book },
  pageContext: { slug, prev, next },
}: ChapterTemplateProps) {
  return (
    <>
      <PageTitle
        title={chapter.frontmatter.title}
        parent={{ to: book.fields.slug, name: book.frontmatter.title }}
      >
        <span>{chapter.timeToRead} min read</span>
      </PageTitle>
      <Toc key={slug} />
      <Markdown html={chapter.html} />
      <PrevNextNav prev={prev} next={next} />
    </>
  );
}

export const Head: HeadFC<ChapterTemplateProps['data']> = ({
  data: { chapter, book },
  location,
}) => (
  <SEO
    title={`${chapter.frontmatter.title} - ${book.frontmatter.title}`}
    description={chapter.excerpt}
    image={book.frontmatter.thumbnail?.publicURL}
    pathname={location.pathname}
    article
    category="Books"
  />
);

export const chapterQuery = graphql`
  query Chapter($slug: String, $book: String) {
    chapter: markdownRemark(fields: { slug: { eq: $slug } }) {
      html
      excerpt(pruneLength: 120, truncate: true)
      timeToRead
      frontmatter {
        title
      }
    }
    book: markdownRemark(
      fields: { book: { eq: $book }, kind: { eq: "book" } }
    ) {
      fields {
        slug
      }
      frontmatter {
        title
        thumbnail {
          publicURL
        }
      }
    }
  }
`;

export default ChapterTemplate;
