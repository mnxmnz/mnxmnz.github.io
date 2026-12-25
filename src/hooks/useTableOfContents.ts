import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent, RefObject } from 'react';

type TocItem = {
  id: string;
  text: string;
  level: number;
};

const HEADING_SELECTOR = 'h2, h3, h4';
const ACTIVE_OFFSET = 120;
const CLICK_LOCK_MS = 700;
const TOC_SCROLL_PADDING = 24;

function slugify(text: string) {
  return text
    .trim()
    .toLowerCase()
    .replaceAll(/[^\s\-0-9a-z가-힣]/gu, '')
    .replaceAll(/[\s-]+/gu, '-')
    .replaceAll(/^-|-$/gu, '');
}

function useTableOfContents(contentRef: RefObject<HTMLElement>) {
  const [items, setItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState('');
  const [isHidden, setIsHidden] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const headingsRef = useRef<HTMLElement[]>([]);
  const lockRef = useRef(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (!contentRef.current) {
      return;
    }

    const headings = [
      ...contentRef.current.querySelectorAll<HTMLElement>(HEADING_SELECTOR),
    ];

    const usedIds = new Set<string>();

    const tocItems = headings.map((heading, index) => {
      const text = heading.textContent.trim();
      const base = heading.id || slugify(text) || `section-${index}`;

      let id = base;
      let suffix = 1;

      while (usedIds.has(id)) {
        id = `${base}-${suffix}`;
        suffix += 1;
      }

      usedIds.add(id);
      heading.id = id;

      return { id, text, level: Number(heading.tagName[1]) };
    });

    headingsRef.current = headings;
    setItems(tocItems);
  }, [contentRef]);

  useEffect(() => {
    if (items.length === 0) {
      return undefined;
    }

    const container = contentRef.current;

    let headingOffsets: number[] = [];
    let contentEnd = Infinity;
    let pageBottom = Infinity;

    const measure = () => {
      const { scrollY } = window;

      headingOffsets = headingsRef.current.map(
        heading => heading.getBoundingClientRect().top + scrollY,
      );
      contentEnd = container
        ? container.getBoundingClientRect().bottom + scrollY
        : Infinity;
      pageBottom = document.documentElement.scrollHeight;
    };

    const update = () => {
      const { scrollY } = window;

      // 본문 끝이 화면 가운데까지 올라오면 다 읽은 것으로 본다.
      setIsHidden(scrollY + window.innerHeight / 2 >= contentEnd);

      if (lockRef.current) {
        return;
      }

      if (scrollY + window.innerHeight >= pageBottom - 4) {
        setActiveId(items.at(-1)?.id ?? '');

        return;
      }

      const activeLine = scrollY + ACTIVE_OFFSET;
      const next = headingOffsets.findIndex(offset => offset > activeLine);
      const current = next === -1 ? items.at(-1) : items[Math.max(next - 1, 0)];

      setActiveId(current?.id ?? '');
    };

    const remeasure = () => {
      measure();
      update();
    };

    measure();

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', remeasure);
    document.addEventListener('toggle', remeasure, { capture: true });

    // 관찰을 시작하면 한 번 바로 불려서 처음 상태도 여기서 정해진다.
    const observer = new ResizeObserver(remeasure);

    if (container) {
      observer.observe(container);
    }

    // 본문 위의 모바일 목차가 열리는 동안에도 제목 위치가 밀린다.
    if (container?.parentElement) {
      observer.observe(container.parentElement);
    }

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', remeasure);
      document.removeEventListener('toggle', remeasure, true);

      observer.disconnect();
    };
  }, [contentRef, items]);

  useEffect(() => {
    const nav = navRef.current;

    if (!nav || !activeId) {
      return;
    }

    const activeLink = nav.querySelector<HTMLElement>('[aria-current]');

    if (!activeLink) {
      return;
    }

    const offsetTop =
      activeLink.getBoundingClientRect().top - nav.getBoundingClientRect().top;
    const linkHeight = activeLink.offsetHeight;
    const viewport = nav.clientHeight;

    if (offsetTop < TOC_SCROLL_PADDING) {
      nav.scrollTop += offsetTop - TOC_SCROLL_PADDING;
    } else if (offsetTop + linkHeight > viewport - TOC_SCROLL_PADDING) {
      nav.scrollTop += offsetTop + linkHeight - viewport + TOC_SCROLL_PADDING;
    }
  }, [activeId]);

  useEffect(() => {
    if (items.length === 0 || !window.location.hash) {
      return undefined;
    }

    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = document.getElementById(id);

    if (!target) {
      return undefined;
    }

    const timer = setTimeout(() => {
      target.scrollIntoView();
      setActiveId(id);
    }, 0);

    return () => {
      clearTimeout(timer);
    };
  }, [items]);

  const handleClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, id: string) => {
      event.preventDefault();

      const target = document.getElementById(id);

      if (!target) {
        return;
      }

      setActiveId(id);

      lockRef.current = true;
      clearTimeout(lockTimerRef.current);

      const isMotionReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      target.scrollIntoView({
        behavior: isMotionReduced ? 'auto' : 'smooth',
      });

      window.history.replaceState(null, '', `#${id}`);

      lockTimerRef.current = setTimeout(() => {
        lockRef.current = false;
      }, CLICK_LOCK_MS);
    },
    [],
  );

  return { items, activeId, isHidden, navRef, handleClick };
}

export default useTableOfContents;
