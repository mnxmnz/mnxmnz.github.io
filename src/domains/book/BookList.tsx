import { GatsbyImage } from 'gatsby-plugin-image';
import React from 'react';

import { BookItem } from './BookList.style';

import { Eyebrow, Meta } from '@/components/Meta/Meta.style';
import { CardTitle } from '@/components/PostList/PostItem.style';
import type { BookProps } from '@/typings/typings';
import { getPlaceholderStyle } from '@/utils/getPlaceholderStyle';

type BookListProps = {
  books: BookProps[];
  counts: Record<string, number>;
  showCategory: boolean;
};

function BookList({ books, counts, showCategory }: Readonly<BookListProps>) {
  return (
    <div>
      {books.map(({ fields, frontmatter: { title, category, cover } }) => (
        <BookItem key={fields.slug} to={fields.slug}>
          <GatsbyImage
            image={cover.childImageSharp.gatsbyImageData}
            alt=""
            style={getPlaceholderStyle(cover.childImageSharp.gatsbyImageData)}
          />
          <div>
            {showCategory && <Eyebrow>{category}</Eyebrow>}
            <CardTitle>{title}</CardTitle>
            <Meta>{counts[fields.book]}편</Meta>
          </div>
        </BookItem>
      ))}
    </div>
  );
}

export default BookList;
