const BLUR_DIVISOR = 32;

const TIMING = { duration: 200, easing: 'ease-out' };

const NOTICEABLE_WAIT_MS = 100;

function reveal(image: HTMLElement): void {
  const { borderRadius } = getComputedStyle(image);
  const clipPath = `inset(0 round ${borderRadius})`;
  const blur = image.offsetWidth / BLUR_DIVISOR;

  image.animate(
    [
      { clipPath, filter: `blur(${blur}px)` },
      { clipPath, filter: 'blur(0)' },
    ],
    TIMING,
  );
}

const { matches: prefersReducedMotion } = matchMedia(
  '(prefers-reduced-motion: reduce)',
);

const startedAt = performance.now();

const isPreviewNoticed = (): boolean =>
  !document.hidden && performance.now() - startedAt > NOTICEABLE_WAIT_MS;

if (!prefersReducedMotion) {
  for (const image of document.images) {
    if (!image.complete) {
      image.addEventListener('load', () => {
        if (isPreviewNoticed()) {
          reveal(image);
        }
      });
    }
  }
}
