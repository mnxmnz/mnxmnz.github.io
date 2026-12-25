export const theme = {
  colors: {
    text: {
      primary: 'var(--color-text-primary)',
      secondary: 'var(--color-text-secondary)',
      onAccent: 'var(--color-text-on-accent)',
    },
    surface: {
      default: 'var(--color-surface-default)',
      glass: 'var(--color-surface-glass)',
      subtle: 'var(--color-surface-subtle)',
      accent: 'var(--color-surface-accent)',
      code: 'var(--color-surface-code)',
    },
    border: {
      subtle: 'var(--color-border-subtle)',
      default: 'var(--color-border-default)',
    },
    accent: {
      default: 'var(--color-accent-default)',
    },
  },
  radius: {
    sm: '0.4rem',
    md: '1rem',
    pill: '100rem',
  },
  fontSize: {
    sm: '1.3rem',
    md: '1.5rem',
    body: '1.6rem',
    lg: '2rem',
    h3: '1.8rem',
    h2: 'var(--font-size-h2)',
    h1: 'var(--font-size-h1)',
  },
  fontFamily: {
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  },
  lineHeight: {
    tight: 1.4,
    base: 1.5,
    body: 1.75,
  },
  space: {
    4: '0.4rem',
    8: '0.8rem',
    12: '1.2rem',
    16: '1.6rem',
    20: '2rem',
    24: '2.4rem',
    32: '3.2rem',
    40: '4rem',
    48: '4.8rem',
    64: '6.4rem',
    80: '8rem',
    96: '9.6rem',
  },
  layout: {
    content: '72rem',
    header: '6rem',
    toc: '20rem',
  },
  touchTarget: '4.4rem',
  transition: '0.2s ease',
  collapseTransition: '0.3s ease-out',
};

export const media = {
  mobile: '@media (max-width: 600px)',
  desktop: '@media (min-width: 1220px)',
};
