import type {
  BlogPosting,
  BreadcrumbList,
  Person,
  ProfilePage,
  WebSite,
} from 'schema-dts';

import { toAbsoluteUrl } from './url';

import { AUTHOR, SECTIONS, SITE } from '@/constants/site';
import type { PageLink } from '@/types';

type Article = Readonly<{
  path: string;
  title: string;
  description: string;
  imagePath: string;
  section: string;
  date: Date | undefined;
}>;

const LANGUAGE = 'ko-KR';

function createAuthor(): Exclude<Person, string> {
  const url = toAbsoluteUrl(SECTIONS.about.href);

  return {
    '@id': `${url}#person`,
    '@type': 'Person',
    name: AUTHOR.name,
    sameAs: [AUTHOR.githubUrl, AUTHOR.linkedInUrl],
    url,
  };
}

export function createWebsiteSchema(): WebSite {
  return {
    '@type': 'WebSite',
    alternateName: SITE.shortTitle,
    description: SITE.description,
    inLanguage: LANGUAGE,
    name: SITE.title,
    publisher: createAuthor(),
    url: toAbsoluteUrl('/'),
  };
}

export function createProfileSchema(photoPath: string): ProfilePage {
  return {
    '@type': 'ProfilePage',
    inLanguage: LANGUAGE,
    mainEntity: {
      ...createAuthor(),
      image: toAbsoluteUrl(photoPath),
      jobTitle: AUTHOR.jobTitle,
    },
    url: toAbsoluteUrl(SECTIONS.about.href),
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

export function createBreadcrumbSchema(
  links: readonly PageLink[],
): BreadcrumbList {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: links.map(({ href, title }, index) => ({
      '@type': 'ListItem',
      item: toAbsoluteUrl(href),
      name: title,
      position: index + 1,
    })),
  };
}
