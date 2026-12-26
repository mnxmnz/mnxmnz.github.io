import type { RenderResult } from 'astro:content';
import { getEntry, render } from 'astro:content';

import { z } from 'astro/zod';

const computedSchema = z.object({
  excerpt: z.string().optional(),
  readingTime: z.number(),
});

type EntryReference = Readonly<{
  collection: 'chapters' | 'posts';
  id: string;
}>;

type RenderedEntry = Pick<RenderResult, 'Content' | 'headings'> &
  z.infer<typeof computedSchema>;

export async function renderEntry({
  collection,
  id,
}: EntryReference): Promise<RenderedEntry> {
  const entry = await getEntry(collection, id);

  if (!entry) {
    throw new Error(`글을 찾을 수 없다: ${collection}/${id}`);
  }

  const { Content, headings, remarkPluginFrontmatter } = await render(entry);

  return {
    Content,
    headings,
    ...computedSchema.parse(remarkPluginFrontmatter),
  };
}
