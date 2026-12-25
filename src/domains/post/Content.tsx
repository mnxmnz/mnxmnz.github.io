import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import { StContent } from './Content.style';
import CopyCodeButton from './CopyCodeButton';

type MarkdownProps = {
  html: string;
  contentRef: React.RefObject<HTMLDivElement>;
};

function Markdown({ html, contentRef }: Readonly<MarkdownProps>) {
  const [codeBlocks, setCodeBlocks] = useState<HTMLElement[]>([]);

  useEffect(() => {
    if (!contentRef.current) {
      return;
    }

    setCodeBlocks([
      ...contentRef.current.querySelectorAll<HTMLElement>('.gatsby-highlight'),
    ]);
  }, [contentRef, html]);

  return (
    <>
      <StContent ref={contentRef} dangerouslySetInnerHTML={{ __html: html }} />
      {codeBlocks.map((block, index) =>
        createPortal(<CopyCodeButton block={block} />, block, `code-${index}`),
      )}
    </>
  );
}

export default Markdown;
