import type { HeadFC, PageProps } from 'gatsby';
import { graphql } from 'gatsby';
import React, { useSyncExternalStore } from 'react';

import { Label } from '@/components/Label/Label.style';
import SEO from '@/components/Layout/SEO';
import BookList from '@/domains/book/BookList';
import CategoryFilter from '@/domains/category/CategoryFilter';
import type { BooksPageProps } from '@/typings/typings';
import { getBookCategoryPath, getCategorySlug } from '@/utils/getCategoryPath';

// 주소가 바뀌면 Gatsby가 location을 새로 넘겨 주므로 따로 구독할 것이 없다.
const unsubscribe = () => undefined;
const subscribe = () => unsubscribe;

function BooksPage({
  data: { books, chapters },
  location,
}: Readonly<PageProps<BooksPageProps>>) {
  const categories = [
    ...new Set(books.nodes.map(book => book.frontmatter.category)),
  ];

  categories.sort((a, b) => a.localeCompare(b, 'ko'));

  // 빌드한 HTML 에는 주소의 ?category= 가 없어서, 화면이 뜬 뒤에 읽는다.
  const search = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => '',
  );
  const params = new URLSearchParams(search);
  const slug = params.get('category');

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
          book =>
            current === undefined || book.frontmatter.category === current,
        )}
        counts={Object.fromEntries(
          chapters.group.map(group => [group.fieldValue, group.totalCount]),
        )}
        showCategory={current === undefined}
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
