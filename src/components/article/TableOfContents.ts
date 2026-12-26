const ACTIVE_LINE = 120;
const CLICK_LOCK_MS = 700;
const LIST_PADDING = 24;
const BOTTOM_TOLERANCE = 4;

function moveToHeading(heading: HTMLElement): void {
  const { matches: prefersReducedMotion } = matchMedia(
    '(prefers-reduced-motion: reduce)',
  );

  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });

  if (prefersReducedMotion) {
    heading.scrollIntoView();
  } else {
    heading.scrollIntoView({ behavior: 'smooth' });
  }

  history.replaceState(history.state, '', `#${heading.id}`);
}

const getDocumentTop = (element: Element): number =>
  element.getBoundingClientRect().top + scrollY;

class TableOfContents extends HTMLElement {
  #sidebar: Element | undefined;
  #headings: HTMLElement[] = [];

  #headingTops: number[] = [];
  #contentBottom = Infinity;
  #pageBottom = Infinity;

  #activeId: string | undefined;
  #lockedUntil = 0;

  public connectedCallback(): void {
    const content = document.querySelector<HTMLElement>('.prose');

    const sidebar = this.querySelector('.sidebar');

    if (!content || !sidebar) {
      return;
    }

    this.#sidebar = sidebar;
    this.#headings = [
      ...content.querySelectorAll<HTMLElement>(':is(h2, h3, h4)[id]'),
    ];
    this.#listen(content);
  }

  #listen(content: HTMLElement): void {
    const update = (): void => {
      this.#update();
    };
    const observer = new ResizeObserver(() => {
      this.#measure(content);
    });

    this.addEventListener('click', event => {
      this.#scrollToHeading(event);
    });
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    observer.observe(content);
    observer.observe(this);
  }

  #measure(content: HTMLElement): void {
    this.#headingTops = this.#headings.map(heading => getDocumentTop(heading));
    this.#contentBottom = getDocumentTop(content) + content.offsetHeight;
    this.#pageBottom = document.documentElement.scrollHeight;
    this.#update();
  }

  #update(): void {
    const { innerHeight, scrollY } = globalThis;

    this.#sidebar?.toggleAttribute(
      'data-faded',
      scrollY + innerHeight / 2 >= this.#contentBottom,
    );

    if (performance.now() < this.#lockedUntil) {
      return;
    }

    this.#setActive(this.#findActiveHeading()?.id);
  }

  #findActiveHeading(): HTMLElement | undefined {
    const { innerHeight, scrollY } = globalThis;
    const isAtBottom =
      scrollY + innerHeight >= this.#pageBottom - BOTTOM_TOLERANCE;
    const passed = this.#headingTops.filter(
      top => isAtBottom || top <= scrollY + ACTIVE_LINE,
    );

    return this.#headings[Math.max(passed.length - 1, 0)];
  }

  #scrollToHeading(event: MouseEvent): void {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      !(event.target instanceof Element)
    ) {
      return;
    }

    const link = event.target.closest('a');
    const heading = this.#headings.find(
      ({ id }) => link?.getAttribute('href') === `#${id}`,
    );

    if (!heading) {
      return;
    }

    event.preventDefault();
    this.#lockedUntil = performance.now() + CLICK_LOCK_MS;
    this.#setActive(heading.id);
    moveToHeading(heading);
  }

  #setActive(id = ''): void {
    if (id === this.#activeId) {
      return;
    }

    this.#activeId = id;

    for (const link of this.querySelectorAll('[aria-current]')) {
      link.removeAttribute('aria-current');
    }

    for (const link of this.querySelectorAll(`[href="#${CSS.escape(id)}"]`)) {
      link.setAttribute('aria-current', 'location');
    }

    this.#revealActiveLink();
  }

  #revealActiveLink(): void {
    const link = this.#sidebar?.querySelector('[aria-current]');

    if (!link || !this.#sidebar) {
      return;
    }

    const list = this.#sidebar.getBoundingClientRect();
    const { top, bottom } = link.getBoundingClientRect();
    const above = top - list.top - LIST_PADDING;
    const below = bottom - list.bottom + LIST_PADDING;

    if (above < 0) {
      this.#sidebar.scrollTop += above;
    } else if (below > 0) {
      this.#sidebar.scrollTop += below;
    }
  }
}

customElements.define('table-of-contents', TableOfContents);
