const EASING = 'cubic-bezier(0.2, 0, 0.38, 0.9)';

const TIMINGS = {
  closing: { duration: 180, easing: EASING },
  opening: { duration: 240, easing: EASING },
};

const getHeight = (element: Element): string =>
  `${element.getBoundingClientRect().height}px`;

function toggle(details: HTMLElement): void {
  const isOpening =
    !details.hasAttribute('open') || details.dataset['collapse'] === 'closing';

  const direction = (isOpening && 'opening') || 'closing';
  const from = getHeight(details);

  for (const animation of details.getAnimations()) {
    animation.cancel();
  }

  details.toggleAttribute('open', isOpening);

  const to = getHeight(details);

  details.toggleAttribute('open', true);
  details.dataset['collapse'] = direction;

  details
    .animate({ height: [from, to] }, TIMINGS[direction])
    .addEventListener('finish', () => {
      details.toggleAttribute('open', isOpening);
      delete details.dataset['collapse'];
    });
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

for (const summary of document.querySelectorAll('summary')) {
  summary.addEventListener('click', event => {
    const { parentElement: details } = summary;

    if (!details || reducedMotion.matches) {
      return;
    }

    event.preventDefault();
    toggle(details);
  });
}
