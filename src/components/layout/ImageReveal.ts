import { reducedMotion } from '@/utils/reducedMotion';

const BLUR_DIVISOR = 32;

const TIMING = { duration: 400, easing: 'ease-out' };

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

if (!reducedMotion.matches) {
  for (const image of document.images) {
    if (!image.complete) {
      image.addEventListener('load', () => {
        reveal(image);
      });
    }
  }
}
