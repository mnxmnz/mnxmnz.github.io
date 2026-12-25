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
  }
};

exports.createPages = ({ actions, graphql }) => {
  const { createPage } = actions;

  const postTemplate = path.resolve('src/templates/PostTemplate.tsx');
  const categoryTemplate = path.resolve('src/templates/CategoryTemplate.tsx');

  return graphql(`
    {
      posts: allMarkdownRemark(sort: { frontmatter: { date: DESC } }) {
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
      category: allMarkdownRemark {
        group(field: { frontmatter: { category: SELECT } }) {
          fieldValue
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
  });
};
