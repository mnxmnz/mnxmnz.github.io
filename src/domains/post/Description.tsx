import React from 'react';

import PostInfo from '@/components/Meta/PostInfo';
import PageTitle from '@/components/PageTitle/PageTitle';
import type { DescriptionProps } from '@/typings/typings';
import { getCategoryPath } from '@/utils/getCategoryPath';

function DescriptionData({
  title,
  date,
  category,
  time,
}: Readonly<DescriptionProps>) {
  return (
    <PageTitle
      title={title}
      parent={{ to: getCategoryPath(category), name: category }}
    >
      <PostInfo date={date} time={time} />
    </PageTitle>
  );
}

export default DescriptionData;
