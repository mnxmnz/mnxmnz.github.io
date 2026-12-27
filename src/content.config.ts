import { defineCollection } from 'astro:content';

import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.strictObject({
      category: z.string(),
      date: z.coerce.date(),
      summary: z.string(),
      thumbnail: image(),
      title: z.string(),
    }),
});

const books = defineCollection({
  loader: glob({ base: './src/content/books', pattern: '*/index.md' }),
  schema: ({ image }) =>
    z.strictObject({
      author: z.string(),
      category: z.string(),
      cover: image(),
      date: z.coerce.date(),
      publisher: z.string(),
      source: z.url(),
      thumbnail: image(),
      title: z.string(),
      translator: z.string().optional(),
    }),
});

const chapters = defineCollection({
  loader: glob({
    base: './src/content/books',
    pattern: ['*/*.md', '!*/index.md'],
  }),
  schema: z.strictObject({
    order: z.number(),
    title: z.string(),
  }),
});

export const collections = { books, chapters, posts };
