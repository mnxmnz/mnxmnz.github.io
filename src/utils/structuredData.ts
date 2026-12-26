import type { BlogPosting, Person, WebSite } from 'schema-dts';

import { toAbsoluteUrl } from './url';

import { AUTHOR, SECTIONS, SITE } from '@/constants/site';

type Article = Readonly<{
  path: string;
  title: string;
  description: string;
  imagePath: string;
  section: string;
  date: Date | undefined;
}>;

const LANGUAGE = 'ko-KR';

function createAuthor(): Person {
  return {
    '@type': 'Person',
    name: AUTHOR.name,
    url: toAbsoluteUrl(SECTIONS.about.href),
  };
}

export function createWebsiteSchema(): WebSite {
  return {
    '@type': 'WebSite',
    description: SITE.description,
    inLanguage: LANGUAGE,
    name: SITE.title,
    publisher: createAuthor(),
    url: toAbsoluteUrl('/'),
  };
}

export function createArticleSchema(article: Article): BlogPosting {
  const url = toAbsoluteUrl(article.path);
  const author = createAuthor();

  return {
    '@type': 'BlogPosting',
    description: article.description,
    headline: article.title,
    image: toAbsoluteUrl(article.imagePath),
    mainEntityOfPage: url,
    url,
    ...(article.date && {
      dateModified: article.date.toISOString(),
      datePublished: article.date.toISOString(),
    }),
    articleSection: article.section,
    author,
    inLanguage: LANGUAGE,
    publisher: author,
  };
}
