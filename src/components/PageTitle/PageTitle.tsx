import { Link } from 'gatsby';
import React from 'react';

import { Title, TitleWrap } from './PageTitle.style';

import { Eyebrow, Meta } from '@/components/Meta/Meta.style';

function PageTitle({
  title,
  parent,
  children,
}: Readonly<{
  title: string;
  parent: { to: string; name: string };
  children: React.ReactNode;
}>) {
  return (
    <TitleWrap>
      <Eyebrow>
        <Link to={parent.to}>{parent.name}</Link>
      </Eyebrow>
      <Title>{title}</Title>
      <Meta>{children}</Meta>
    </TitleWrap>
  );
}

export default PageTitle;
