import type { PageLink } from '@/types';

const MAX_TITLES = 3;

export function joinTitles(links: readonly PageLink[]): string {
  return links
    .slice(0, MAX_TITLES)
    .map(({ title }) => title)
    .join(', ');
}
