import type { HeadFC } from 'gatsby';
import React from 'react';

import SEO from '@/components/Layout/SEO';
import NotFound from '@/domains/404/NotFound';

function NotFoundPage() {
  return <NotFound />;
}

export const Head: HeadFC = ({ location }) => (
  <SEO title="찾을 수 없는 페이지" pathname={location.pathname} />
);

export default NotFoundPage;
