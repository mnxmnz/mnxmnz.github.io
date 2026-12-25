import type { HeadFC } from 'gatsby';
import { graphql } from 'gatsby';
import React from 'react';

import SEO from '@/components/Layout/SEO';
import PageTitle from '@/components/PageTitle/PageTitle';
import { ChapterItem } from '@/domains/book/ChapterList.style';
import type { BookTemplateProps } from '@/typings/typings';
import { getBookCategoryPath } from '@/utils/getCategoryPath';

function BookTemplate({
  data: { book, chapters },
}: Readonly<BookTemplateProps>) {
  const { title, category } = book.frontmatter;

  return (
    <>
      <PageTitle
        title={title}
        parent={{ to: getBookCategoryPath(category), name: category }}
      >
        <span>{chapters.nodes.length}편</span>
      </PageTitle>
      <div>
        {chapters.nodes.map(({ fields, frontmatter }) => (
          <ChapterItem key={fields.slug} to={fields.slug}>
            {frontmatter.title}
          </ChapterItem>
        ))}
      </div>
    </>
  );
}

export const Head: HeadFC<BookTemplateProps['data']> = ({ data, location }) => {
  const { title, thumbnail } = data.book.frontmatter;

  return (
    <SEO
      title={title}
      description={`${title} 책을 읽고 챕터별로 정리한 글 목록입니다.`}
      image={thumbnail?.publicURL}
      pathname={location.pathname}
    />
  );
};

export const bookQuery = graphql`
  query Book($book: String) {
    book: markdownRemark(
      fields: { book: { eq: $book }, kind: { eq: "book" } }
    ) {
      frontmatter {
        title
        category
        thumbnail {
          publicURL
        }
      }
    }
    chapters: allMarkdownRemark(
      filter: { fields: { book: { eq: $book }, kind: { eq: "chapter" } } }
      sort: { frontmatter: { order: ASC } }
    ) {
      nodes {
        fields {
          slug
        }
        frontmatter {
          title
        }
      }
    }
  }
`;

export default BookTemplate;
