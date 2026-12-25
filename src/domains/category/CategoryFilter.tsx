import React from 'react';

import { FilterItem, FilterWrap } from './CategoryFilter.style';

type CategoryFilterProps = {
  allPath: string;
  categories: { name: string; to: string }[];
  current?: string | undefined;
};

function CategoryFilter({
  allPath,
  categories,
  current,
}: Readonly<CategoryFilterProps>) {
  return (
    <FilterWrap aria-label="카테고리">
      <FilterItem
        to={allPath}
        aria-current={current === undefined ? 'page' : undefined}
      >
        <span data-label="All">All</span>
      </FilterItem>
      {categories.map(({ name, to }) => (
        <FilterItem
          key={name}
          to={to}
          aria-current={name === current ? 'page' : undefined}
        >
          <span data-label={name}>{name}</span>
        </FilterItem>
      ))}
    </FilterWrap>
  );
}

export default CategoryFilter;
