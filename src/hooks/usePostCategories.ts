import { graphql, useStaticQuery } from 'gatsby';

import type { CategoryProps } from '@/typings/typings';
import { getCategoryPath } from '@/utils/getCategoryPath';

function usePostCategories() {
  const { categoryList } = useStaticQuery<CategoryProps>(graphql`
    query {
      categoryList: allMarkdownRemark(
        filter: { fields: { kind: { eq: "post" } } }
      ) {
        group(field: { frontmatter: { category: SELECT } }) {
          fieldValue
        }
      }
    }
  `);

  return categoryList.group.map(({ fieldValue }) => ({
    name: fieldValue,
    to: getCategoryPath(fieldValue),
  }));
}

export default usePostCategories;
