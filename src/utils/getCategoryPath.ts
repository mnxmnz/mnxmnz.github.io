// gatsby-node.js 의 카테고리 페이지 경로와 같은 규칙이어야 한다.
export function getCategorySlug(category: string) {
  return category.toLowerCase().replace(/[ /]/gi, '-').replace(/\./g, '');
}

export function getCategoryPath(category: string) {
  return `/${getCategorySlug(category)}`;
}

export function getBookCategoryPath(category: string) {
  return `/books/?category=${getCategorySlug(category)}`;
}
