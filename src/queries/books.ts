import type { CollectionEntry } from 'astro:content';
import { getCollection } from 'astro:content';

import type { BookSummary, PageLink, TitledEntry } from '@/types';
import { getBookCategoryPath, getCategories } from '@/utils/category';

export type Book = CollectionEntry<'books'>;

export type Chapter = CollectionEntry<'chapters'>;

export function toBookLink({ id, data }: TitledEntry): PageLink {
  return { href: `/books/${id}/`, title: data.title };
}

export async function getBooks(): Promise<Book[]> {
  const books = await getCollection('books');

  return books.toSorted(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

export async function getChapters(bookId: string): Promise<Chapter[]> {
  const chapters = await getCollection('chapters', ({ id }) =>
    id.startsWith(`${bookId}/`),
  );

  return chapters.toSorted((a, b) => a.data.order - b.data.order);
}

export async function getBookSummaries(): Promise<BookSummary[]> {
  const books = await getBooks();

  return Promise.all(
    books.map(async book => {
      const chapters = await getChapters(book.id);
      const { category, cover } = book.data;

      return {
        ...toBookLink(book),
        category,
        chapterCount: chapters.length,
        cover,
      };
    }),
  );
}

export async function getBookCategories(): Promise<PageLink[]> {
  const books = await getCollection('books');

  return getCategories(books.map(({ data }) => data)).map(category => ({
    href: getBookCategoryPath(category),
    title: category,
  }));
}
