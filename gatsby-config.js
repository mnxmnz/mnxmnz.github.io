module.exports = {
  siteMetadata: {
    siteUrl: 'https://mnxmnz.github.io',
    title: '김민지 블로그',
    description: '개발자 김민지의 블로그입니다. 배우고 경험한 것을 기록합니다.',
    author: '김민지',
  },
  plugins: [
    'gatsby-plugin-emotion',
    {
      resolve: 'gatsby-plugin-sitemap',
      options: {
        excludes: ['/404', '/404.html', '/category'],
        query: `
          {
            site {
              siteMetadata {
                siteUrl
              }
            }
            allSitePage {
              nodes {
                path
              }
            }
            allMarkdownRemark {
              nodes {
                fields {
                  slug
                }
                frontmatter {
                  date
                }
              }
            }
          }
        `,
        resolvePages: ({
          allSitePage: { nodes: allPages },
          allMarkdownRemark: { nodes: posts },
        }) => {
          const lastmodBySlug = posts.reduce((acc, node) => {
            if (node.fields?.slug) {
              acc[node.fields.slug] = node.frontmatter.date;
            }

            return acc;
          }, {});

          return allPages
            .filter(page => !page.path.includes('/404'))
            .map(page => ({
              ...page,
              lastmod: lastmodBySlug[page.path],
            }));
        },
        serialize: ({ path, lastmod }) => {
          const entry = { url: path };

          if (lastmod) {
            entry.lastmod = lastmod;
          }

          return entry;
        },
      },
    },
    {
      resolve: 'gatsby-plugin-robots-txt',
      options: {
        host: 'https://mnxmnz.github.io',
        sitemap: 'https://mnxmnz.github.io/sitemap-index.xml',
        policy: [
          {
            userAgent: '*',
            allow: '/',
          },
        ],
      },
    },
    {
      resolve: 'gatsby-plugin-canonical-urls',
      options: {
        siteUrl: 'https://mnxmnz.github.io',
        stripQueryString: true,
      },
    },
    {
      resolve: 'gatsby-plugin-hotjar',
      options: {
        includeInDevelopment: false,
        id: 3147203,
        sv: 6,
      },
    },
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: '김민지 블로그',
        short_name: 'mnz',
        lang: 'ko',
        start_url: '/',
        display: 'browser',
        background_color: '#ffffff',
        theme_color: '#ffffff',
        theme_color_in_head: false,
        icon: 'src/assets/images/icon.png',
        legacy: false,
      },
    },
    {
      resolve: 'gatsby-plugin-feed',
      options: {
        query: `
          {
            site {
              siteMetadata {
                title
                description
                siteUrl
              }
            }
          }
        `,
        feeds: [
          {
            title: '김민지 블로그',
            output: '/rss.xml',
            site_url: 'https://mnxmnz.github.io',
            language: 'ko',
            query: `
              {
                allMarkdownRemark(
                  filter: { fields: { kind: { eq: "post" } } }
                  sort: { frontmatter: { date: DESC } }
                ) {
                  edges {
                    node {
                      fields {
                        slug
                      }
                      html
                      frontmatter {
                        title
                        summary
                        date
                      }
                    }
                  }
                }
              }
            `,
            serialize: ({ query: { site, allMarkdownRemark } }) => {
              const { siteUrl } = site.siteMetadata;
              return allMarkdownRemark.edges.map(({ node }) => {
                const url = siteUrl + node.fields.slug;
                // RSS 리더에서도 이미지와 링크가 열리도록 전체 주소로 바꾼다.
                const html = node.html.replace(
                  /((?:src|href|srcset)="|,\s+(?=\/static\/))\/(?!\/)/g,
                  `$1${siteUrl}/`,
                );
                return {
                  title: node.frontmatter.title,
                  description:
                    node.frontmatter.summary || node.frontmatter.title,
                  url,
                  guid: url,
                  pubDate: new Date(node.frontmatter.date).toUTCString(),
                  custom_elements: [{ 'content:encoded': html }],
                };
              });
            },
          },
        ],
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'contents',
        path: `${__dirname}/contents`,
      },
      __key: 'contents',
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'static',
        path: `${__dirname}/static`,
      },
      __key: 'static',
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'assets',
        path: `${__dirname}/src/assets`,
      },
      __key: 'assets',
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'components',
        path: `${__dirname}/src/components`,
      },
      __key: 'components',
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'constants',
        path: `${__dirname}/src/constants`,
      },
      __key: 'constants',
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'domains',
        path: `${__dirname}/src/domains`,
      },
      __key: 'domains',
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'hooks',
        path: `${__dirname}/src/hooks`,
      },
      __key: 'hooks',
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'pages',
        path: `${__dirname}/src/pages`,
      },
      __key: 'pages',
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'styles',
        path: `${__dirname}/src/styles`,
      },
      __key: 'styles',
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'templates',
        path: `${__dirname}/src/templates`,
      },
      __key: 'templates',
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'typings',
        path: `${__dirname}/src/typings`,
      },
      __key: 'typings',
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'utils',
        path: `${__dirname}/src/utils`,
      },
      __key: 'utils',
    },
    {
      resolve: 'gatsby-plugin-typescript',
      options: {
        isTSX: true,
        allExtensions: true,
      },
    },
    {
      resolve: 'gatsby-transformer-remark',
      options: {
        plugins: [
          {
            resolve: 'gatsby-remark-smartypants',
            options: {
              dashes: 'oldschool',
            },
          },
          {
            resolve: 'gatsby-remark-images',
            options: {
              maxWidth: 720,
              quality: 100,
              withWebp: true,
            },
          },
          {
            resolve: 'gatsby-remark-copy-linked-files',
            options: {},
          },
          {
            resolve: 'gatsby-remark-external-links',
            options: {
              target: '_blank',
              rel: 'nofollow',
            },
          },
          'gatsby-remark-shiki',
        ],
      },
    },
    {
      resolve: 'gatsby-plugin-sharp',
      options: {
        defaults: {
          formats: ['auto', 'webp'],
          quality: 100,
          placeholder: 'blurred',
        },
      },
    },
    'gatsby-transformer-sharp',
    'gatsby-plugin-image',
  ],
};
