'use strict';

const path = require('node:path');

const { createFilePath } = require('gatsby-source-filesystem');

/**
 * @typedef {{ fields: { slug: string, book: string }, frontmatter: { title: string } }} PageNode
 * @typedef {{
 *   posts: { nodes: (PageNode & { frontmatter: { category: string } })[] },
 *   category: { group: { fieldValue: string }[] },
 *   books: { nodes: Pick<PageNode, 'fields'>[] },
 *   chapters: { nodes: PageNode[] },
 * }} PagesQuery
 */

/** @param {PageNode | undefined} node */
const toLink = node =>
  node && { to: node.fields.slug, title: node.frontmatter.title };

/** @type {import('gatsby').GatsbyNode['onCreateWebpackConfig']} */
exports.onCreateWebpackConfig = ({ actions }) => {
  actions.setWebpackConfig({
    resolve: {
      alias: {
        '@/components': path.resolve(__dirname, 'src/components'),
        '@/constants': path.resolve(__dirname, 'src/constants'),
        '@/domains': path.resolve(__dirname, 'src/domains'),
        '@/hooks': path.resolve(__dirname, 'src/hooks'),
        '@/styles': path.resolve(__dirname, 'src/styles'),
        '@/typings': path.resolve(__dirname, 'src/typings'),
        '@/utils': path.resolve(__dirname, 'src/utils'),
      },
    },
  });
};

/** @type {import('gatsby').GatsbyNode['onCreateNode']} */
exports.onCreateNode = ({ node, getNode, actions }) => {
  const { createNodeField } = actions;

  if (node.internal.type !== 'MarkdownRemark') {
    return;
  }

  const slug = createFilePath({ node, getNode });

  createNodeField({ node, name: 'slug', value: slug });

  // contents/books/<책>/index.md 는 책, 같은 폴더의 나머지는 챕터, 그 밖은 블로그 글이다.
  const [section, book, chapter] = slug.split('/').filter(Boolean);

  if (section !== 'books') {
    createNodeField({ node, name: 'kind', value: 'post' });
    return;
  }

  createNodeField({
    node,
    name: 'kind',
    value: chapter === undefined ? 'book' : 'chapter',
  });
  createNodeField({ node, name: 'book', value: book });
};

/** @type {import('gatsby').GatsbyNode['createPages']} */
exports.createPages = async ({ actions, graphql, reporter }) => {
  const { createPage } = actions;

  const postTemplate = path.resolve('src/templates/PostTemplate.tsx');
  const categoryTemplate = path.resolve('src/templates/CategoryTemplate.tsx');
  const bookTemplate = path.resolve('src/templates/BookTemplate.tsx');
  const chapterTemplate = path.resolve('src/templates/ChapterTemplate.tsx');

  /** @type {{ data?: PagesQuery, errors?: Error[] }} */
  const result = await graphql(`
    {
      posts: allMarkdownRemark(
        filter: { fields: { kind: { eq: "post" } } }
        sort: { frontmatter: { date: DESC } }
      ) {
        nodes {
          fields {
            slug
          }
          frontmatter {
            title
            category
          }
        }
      }
      category: allMarkdownRemark(
        filter: { fields: { kind: { eq: "post" } } }
      ) {
        group(field: { frontmatter: { category: SELECT } }) {
          fieldValue
        }
      }
      books: allMarkdownRemark(filter: { fields: { kind: { eq: "book" } } }) {
        nodes {
          fields {
            slug
            book
          }
        }
      }
      chapters: allMarkdownRemark(
        filter: { fields: { kind: { eq: "chapter" } } }
        sort: { frontmatter: { order: ASC } }
      ) {
        nodes {
          fields {
            slug
            book
          }
          frontmatter {
            title
          }
        }
      }
    }
  `);

  if (!result.data || result.errors) {
    reporter.panicOnBuild(
      '페이지를 만들 글 목록을 불러오지 못했다.',
      result.errors,
    );
    return;
  }

  const { posts, category, books, chapters } = result.data;

  // 최신 글이 앞에 오므로 이전 글은 뒤, 다음 글은 앞에 있다.
  for (const [index, post] of posts.nodes.entries()) {
    const { slug } = post.fields;

    createPage({
      path: slug,
      component: postTemplate,
      context: {
        slug,
        category: post.frontmatter.category,
        section: '/',
        prev: toLink(posts.nodes[index + 1]),
        next: toLink(posts.nodes[index - 1]),
      },
    });
  }

  for (const { fieldValue } of category.group) {
    const slug = fieldValue
      .toLowerCase()
      .replaceAll(/[ /]/gu, '-')
      .replaceAll('.', '');

    createPage({
      path: `${slug}/`,
      component: categoryTemplate,
      context: { category: fieldValue, section: '/' },
    });
  }

  for (const { fields } of books.nodes) {
    const { slug, book } = fields;

    createPage({
      path: slug,
      component: bookTemplate,
      context: { book, section: '/books' },
    });

    const bookChapters = chapters.nodes.filter(
      chapter => chapter.fields.book === book,
    );

    for (const [index, chapter] of bookChapters.entries()) {
      createPage({
        path: chapter.fields.slug,
        component: chapterTemplate,
        context: {
          slug: chapter.fields.slug,
          book,
          section: '/books',
          prev: toLink(bookChapters[index - 1]),
          next: toLink(bookChapters[index + 1]),
        },
      });
    }
  }
};
