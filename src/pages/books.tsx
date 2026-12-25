import { HeadFC, PageProps, graphql } from 'gatsby';
import React, { useEffect, useState } from 'react';

import { Label } from '@/components/Label/Label.style';
import SEO from '@/components/Layout/SEO';
import BookList from '@/domains/book/BookList';
import CategoryFilter from '@/domains/category/CategoryFilter';
import { BooksPageProps } from '@/typings/typings';
import { getBookCategoryPath, getCategorySlug } from '@/utils/getCategoryPath';

function BooksPage({
  data: { books, chapters },
  location,
}: PageProps<BooksPageProps>) {
  const categories = Array.from(
    new Set(books.nodes.map(book => book.frontmatter.category)),
  ).sort();

  // 빌드한 HTML 에는 주소의 ?category= 가 없어서, 화면이 뜬 뒤에 읽는다.
  const [slug, setSlug] = useState<string | null>(null);

  useEffect(() => {
    setSlug(new URLSearchParams(location.search).get('category'));
  }, [location.search]);

  const current = categories.find(name => getCategorySlug(name) === slug);

  return (
    <>
      <Label as="h1">Books</Label>
      <CategoryFilter
        allPath="/books/"
        categories={categories.map(name => ({
          name,
          to: getBookCategoryPath(name),
        }))}
        current={current}
      />
      <BookList
        books={books.nodes.filter(
          book => !current || book.frontmatter.category === current,
        )}
        counts={Object.fromEntries(
          chapters.group.map(group => [group.fieldValue, group.totalCount]),
        )}
        showCategory={!current}
      />
    </>
  );
}

export const Head: HeadFC = ({ location }) => (
  <SEO
    title="Books"
    description="개발 서적을 읽고 정리한 글 목록입니다."
    image="/cover/books.png"
    pathname={location.pathname}
  />
);

export const booksQuery = graphql`
  {
    books: allMarkdownRemark(
      filter: { fields: { kind: { eq: "book" } } }
      sort: { frontmatter: { date: DESC } }
    ) {
      nodes {
        fields {
          slug
          book
        }
        frontmatter {
          title
          category
          cover {
            childImageSharp {
              gatsbyImageData(width: 80, height: 100, layout: FIXED)
            }
          }
        }
      }
    }
    chapters: allMarkdownRemark(
      filter: { fields: { kind: { eq: "chapter" } } }
    ) {
      group(field: { fields: { book: SELECT } }) {
        fieldValue
        totalCount
      }
    }
  }
`;

export default BooksPage;
