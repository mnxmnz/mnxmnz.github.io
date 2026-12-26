import { slug } from 'github-slugger';

export function getPostCategoryPath(category: string): string {
  return `/${slug(category)}/`;
}

export function getBookCategoryPath(category: string): string {
  return `/books/?category=${slug(category)}`;
}

export function getCategories(
  items: readonly Readonly<{ category: string }>[],
): string[] {
  const categories = new Set(items.map(({ category }) => category));

  return [...categories].toSorted((a, b) => a.localeCompare(b, 'ko'));
}
