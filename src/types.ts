import type { ImageMetadata } from 'astro';

export type PageLink = Readonly<{
  href: string;
  title: string;
}>;

export type TitledEntry = Readonly<{
  id: string;
  data: Readonly<{ title: string }>;
}>;

export type PostSummary = PageLink &
  Readonly<{
    summary: string;
    date: Date;
    category: string;
    readingTime: number;
  }>;

export type BookSummary = PageLink &
  Readonly<{
    category: string;
    cover: ImageMetadata;
    chapterCount: number;
  }>;

export type SeoProps = Readonly<{
  title?: string;
  shareTitle?: string;
  description?: string;
  image?: ImageMetadata;
  article?: Readonly<{ section: string; date: Date | undefined }>;
  schemas?: readonly object[];
  noindex?: boolean;
}>;
