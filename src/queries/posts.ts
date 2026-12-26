import type { CollectionEntry } from 'astro:content';
import { getCollection } from 'astro:content';

import { renderEntry } from './renderEntry';

import type { PageLink, PostSummary, TitledEntry } from '@/types';
import { getCategories, getPostCategoryPath } from '@/utils/category';

export type Post = CollectionEntry<'posts'>;

type RelatedPosts = {
  isSameCategory: boolean;
  posts: PostSummary[];
};

const RELATED_POST_COUNT = 3;

export function toPostLink({ id, data }: TitledEntry): PageLink {
  return { href: `/${id}/`, title: data.title };
}

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');

  return posts.toSorted(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

export async function getPostSummaries(): Promise<PostSummary[]> {
  const posts = await getPosts();

  return Promise.all(
    posts.map(async post => {
      const { readingTime } = await renderEntry(post);
      const { summary, date, category } = post.data;

      return { ...toPostLink(post), category, date, readingTime, summary };
    }),
  );
}

export async function getPostCategories(): Promise<PageLink[]> {
  const posts = await getCollection('posts');

  return getCategories(posts.map(({ data }) => data)).map(category => ({
    href: getPostCategoryPath(category),
    title: category,
  }));
}

export async function getRelatedPosts(
  currentPath: string,
  category: string,
): Promise<RelatedPosts> {
  const summaries = await getPostSummaries();
  const others = summaries.filter(({ href }) => href !== currentPath);
  const related = others.filter(other => other.category === category);

  if (related.length === 0) {
    return {
      isSameCategory: false,
      posts: others.slice(0, RELATED_POST_COUNT),
    };
  }

  return { isSameCategory: true, posts: related.slice(0, RELATED_POST_COUNT) };
}
