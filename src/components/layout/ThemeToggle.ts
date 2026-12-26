const STORAGE_KEY = 'theme';

const THEMES = ['light', 'dark'];

const darkScheme = matchMedia('(prefers-color-scheme: dark)');
const { dataset } = document.documentElement;

const isSystemTheme = (theme: string): boolean =>
  darkScheme.matches === (theme === 'dark');

function toggleTheme(): void {
  const next = THEMES.find(theme => theme !== dataset['theme']) ?? 'light';

  dataset['theme'] = next;

  if (isSystemTheme(next)) {
    localStorage.removeItem(STORAGE_KEY);
  } else {
    localStorage.setItem(STORAGE_KEY, next);
  }
}

function applySavedTheme(): void {
  dataset['theme'] =
    localStorage.getItem(STORAGE_KEY) ??
    THEMES.find(theme => isSystemTheme(theme));
}

class ThemeToggle extends HTMLElement {
  public connectedCallback(): void {
    this.addEventListener('click', toggleTheme);
    darkScheme.addEventListener('change', applySavedTheme);
    addEventListener('storage', applySavedTheme);
  }
}

customElements.define('theme-toggle', ThemeToggle);
