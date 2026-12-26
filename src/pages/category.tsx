import { Link } from 'gatsby';
import React from 'react';

import { Label } from '@/components/Label/Label.style';

// 예전 /category 주소로 들어온 방문자를 홈으로 보낸다.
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
