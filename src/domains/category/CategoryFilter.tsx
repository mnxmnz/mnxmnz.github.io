import React from 'react';

import { FilterItem, FilterWrap } from './CategoryFilter.style';

type CategoryFilterProps = {
  allPath: string;
  categories: { name: string; to: string }[];
  current?: string;
};

function CategoryFilter({ allPath, categories, current }: CategoryFilterProps) {
  return (
    <FilterWrap aria-label="카테고리">
      <FilterItem to={allPath} aria-current={current ? undefined : 'page'}>
        <span>All</span>
      </FilterItem>
      {categories.map(({ name, to }) => (
        <FilterItem
          key={name}
          to={to}
          aria-current={name === current ? 'page' : undefined}
        >
          <span>{name}</span>
        </FilterItem>
      ))}
    </FilterWrap>
  );
}

export default CategoryFilter;
