import type { IGatsbyImageData } from 'gatsby-plugin-image';
import type { ReactNode } from 'react';

export type DescriptionProps = {
  title: string;
  date: string;
  category: string;
  time: number;
};

type ThumbnailProps = {
  thumbnail: {
    publicURL?: string;
  };
};

type FrontmatterProps = {
  summary: string;
} & DescriptionProps &
  ThumbnailProps;

type ContentProps = {
  node: {
    id: string;
    fields: {
      slug: string;
    };
    timeToRead: number;
    frontmatter: FrontmatterProps;
  };
};

export type PostItemListProps = {
  posts: ContentProps[];
};

export type PostItemProps = FrontmatterProps & { link: string };

type PostProps = {
  fields: {
    slug: string;
  };
  html: string;
  timeToRead: number;
  frontmatter: FrontmatterProps;
};

export type PrevNextProps = {
  prev?: LinkProps | undefined;
  next?: LinkProps | undefined;
};

export type PostTemplateProps = {
  data: {
    post: PostProps;
    relatedPosts: {
      edges: ContentProps[];
    };
    latestPosts: {
      edges: ContentProps[];
    };
  };
  pageContext: PrevNextProps;
};

type CategoryItemProps = {
  fieldValue: string;
};

export type CategoryProps = {
  categoryList: {
    group: CategoryItemProps[];
  };
};

export type CategoryTemplateProps = {
  data: {
    posts: {
      edges: ContentProps[];
    };
  };
  pageContext: {
    category: string;
  };
};

export type IndexProps = {
  data: {
    posts: {
      edges: ContentProps[];
    };
  };
};

type LinkProps = {
  to: string;
  title: string;
};

export type BookProps = {
  fields: {
    slug: string;
    book: string;
  };
  frontmatter: {
    title: string;
    category: string;
    cover: {
      childImageSharp: {
        gatsbyImageData: IGatsbyImageData;
      };
    };
  };
};

export type BooksPageProps = {
  books: {
    nodes: BookProps[];
  };
  chapters: {
    group: {
      fieldValue: string;
      totalCount: number;
    }[];
  };
};

export type BookTemplateProps = {
  data: {
    book: {
      frontmatter: {
        title: string;
        category: string;
      } & Partial<ThumbnailProps>;
    };
    chapters: {
      nodes: {
        fields: {
          slug: string;
        };
        frontmatter: {
          title: string;
        };
      }[];
    };
  };
};

export type ChapterTemplateProps = {
  data: {
    chapter: {
      html: string;
      excerpt: string;
      timeToRead: number;
      frontmatter: {
        title: string;
      };
    };
    book: {
      fields: {
        slug: string;
      };
      frontmatter: {
        title: string;
      } & Partial<ThumbnailProps>;
    };
  };
  pageContext: PrevNextProps & {
    slug: string;
  };
};

export type MetaProps = {
  title?: string;
  description?: string | undefined;
  image?: string | undefined;
  pathname?: string;
  article?: boolean;
  date?: string;
  category?: string;
  children?: ReactNode;
};

export type SiteMetadataProps = {
  site: {
    siteMetadata: {
      title: string;
      description: string;
      siteUrl: string;
      author: string;
    };
  };
  file: {
    publicURL: string;
  } | null;
};
