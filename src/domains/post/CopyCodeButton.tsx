import React from 'react';
import { FiCheck, FiCopy, FiX } from 'react-icons/fi';

import useCopy, { COPY_MESSAGE } from '@/hooks/useCopy';

const ICON = { idle: FiCopy, copied: FiCheck, failed: FiX };

function CopyCodeButton({ block }: Readonly<{ block: HTMLElement }>) {
  const { status, copy } = useCopy();
  const Icon = ICON[status];

  return (
    <button
      type="button"
      data-copied={status === 'copied'}
      aria-label={status === 'idle' ? '코드 복사' : COPY_MESSAGE[status]}
      onClick={() => {
        void copy(block.querySelector('code')?.textContent ?? '');
      }}
    >
      <Icon aria-hidden="true" />
    </button>
  );
}

export default CopyCodeButton;
