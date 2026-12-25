import { Link } from 'gatsby';
import React from 'react';

import { Label } from '@/components/Label/Label.style';

// 카테고리 목록은 홈으로 합쳤다. 예전 주소로 들어오면 홈으로 보낸다.
function CategoryPage() {
  return (
    <Label as="h1">
      <Link to="/">글 목록으로 이동합니다</Link>
    </Label>
  );
}

export function Head() {
  return (
    <>
      <title>글 목록으로 이동합니다</title>
      <meta httpEquiv="refresh" content="0; url=/" />
    </>
  );
}

export default CategoryPage;
