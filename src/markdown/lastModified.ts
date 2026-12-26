import { globSync } from 'node:fs';
import path from 'node:path';

import { z } from 'astro/zod';
import matter from 'gray-matter';

const CONTENT_DIR = 'src/content';

const frontmatterSchema = z.object({ date: z.coerce.date().optional() });

const getPagePath = (file: string): string =>
  `/${file.replace(/^posts\//v, '').replace(/(?:\/index)?\.md$/v, '')}/`;

// 사이트맵 통합에서는 astro:content를 쓸 수 없어, 글의 날짜를 파일에서 직접 읽는다.
export function getLastModifiedDates(): Map<
  string,
  { lastmod: string } | undefined
> {
  const files = globSync('**/*.md', { cwd: CONTENT_DIR });

  return new Map(
    files.map(file => {
      const { data } = matter.read(path.join(CONTENT_DIR, file));

      const { date } = frontmatterSchema.parse(data);

      return [getPagePath(file), date && { lastmod: date.toISOString() }];
    }),
  );
}
