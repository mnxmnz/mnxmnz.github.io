import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { StContent } from './Content.style';
import CopyCodeButton from './CopyCodeButton';

export const POST_CONTENT_ID = 'post-content';

function Markdown({ html }: { html: string }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [codeBlocks, setCodeBlocks] = useState<HTMLElement[]>([]);

  useEffect(() => {
    if (!contentRef.current) {
      return;
    }

    setCodeBlocks(
      Array.from(
        contentRef.current.querySelectorAll<HTMLElement>('.gatsby-highlight'),
      ),
    );
  }, [html]);

  return (
    <>
      <StContent
        ref={contentRef}
        id={POST_CONTENT_ID}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {codeBlocks.map((block, index) =>
        createPortal(<CopyCodeButton block={block} />, block, `code-${index}`),
      )}
    </>
  );
}

export default Markdown;
