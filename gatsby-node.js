const path = require('path');

const { createFilePath } = require('gatsby-source-filesystem');

exports.onCreateWebpackConfig = ({ getConfig, actions }) => {
  const output = getConfig().output || {};

  actions.setWebpackConfig({
    output,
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

exports.onCreateNode = ({ node, getNode, actions }) => {
  const { createNodeField } = actions;

  if (node.internal.type === 'MarkdownRemark') {
    const slug = createFilePath({ node, getNode });

    createNodeField({ node, name: 'slug', value: slug });

    // contents/books/<책>/index.md 는 책, 같은 폴더의 나머지는 챕터, 그 밖은 블로그 글이다.
    const [section, book, chapter] = slug.split('/').filter(Boolean);

    if (section === 'books') {
      createNodeField({
        node,
        name: 'kind',
        value: chapter ? 'chapter' : 'book',
      });
      createNodeField({ node, name: 'book', value: book });
    } else {
      createNodeField({ node, name: 'kind', value: 'post' });
    }
  }
};

exports.createPages = ({ actions, graphql }) => {
  const { createPage } = actions;

  const postTemplate = path.resolve('src/templates/PostTemplate.tsx');
  const categoryTemplate = path.resolve('src/templates/CategoryTemplate.tsx');
  const bookTemplate = path.resolve('src/templates/BookTemplate.tsx');
  const chapterTemplate = path.resolve('src/templates/ChapterTemplate.tsx');

  return graphql(`
    {
      posts: allMarkdownRemark(
        filter: { fields: { kind: { eq: "post" } } }
        sort: { frontmatter: { date: DESC } }
      ) {
        edges {
          node {
            fields {
              slug
            }
            frontmatter {
              title
              category
            }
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
  `).then(result => {
    if (result.errors) {
      return Promise.reject(result.errors);
    }

    const toLink = node =>
      node && { to: node.fields.slug, title: node.frontmatter.title };

    // 최신 글이 앞에 오므로 이전 글은 뒤, 다음 글은 앞에 있다.
    const posts = result.data.posts.edges.map(({ node }) => node);

    posts.forEach((post, index) => {
      const { slug } = post.fields;
      const prev = toLink(posts[index + 1]);
      const next = toLink(posts[index - 1]);

      createPage({
        path: slug,
        component: postTemplate,
        context: {
          slug,
          category: post.frontmatter.category,
          section: '/',
          prev,
          next,
        },
      });
    });

    const categories = result.data.category.group;

    categories.forEach(category => {
      createPage({
        path: `${category.fieldValue
          .toLowerCase()
          .replace(/[ /]/gi, '-')
          .replace(/\./g, '')}/`,
        component: categoryTemplate,
        context: { category: category.fieldValue, section: '/' },
      });
    });

    result.data.books.nodes.forEach(({ fields: { slug, book } }) => {
      createPage({
        path: slug,
        component: bookTemplate,
        context: { book, section: '/books' },
      });

      const chapters = result.data.chapters.nodes.filter(
        chapter => chapter.fields.book === book,
      );

      chapters.forEach((chapter, index) => {
        createPage({
          path: chapter.fields.slug,
          component: chapterTemplate,
          context: {
            slug: chapter.fields.slug,
            book,
            section: '/books',
            prev: toLink(chapters[index - 1]),
            next: toLink(chapters[index + 1]),
          },
        });
      });
    });
  });
};
