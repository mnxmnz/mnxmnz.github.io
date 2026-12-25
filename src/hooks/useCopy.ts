import { useEffect, useRef, useState } from 'react';

type CopyStatus = 'idle' | 'copied' | 'failed';

const RESET_MS = 1800;

export const COPY_MESSAGE = { copied: '복사 완료', failed: '복사 실패' };

function useCopy() {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(
    () => () => {
      clearTimeout(timerRef.current);
    },
    [],
  );

  const copy = async (text: string) => {
    let next: CopyStatus = 'copied';

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = 'failed';
    }

    setStatus(next);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setStatus('idle');
    }, RESET_MS);
  };

  return { status, copy };
}

export default useCopy;
