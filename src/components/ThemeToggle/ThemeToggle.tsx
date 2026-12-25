import React, { useEffect } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';

import { ToggleButton } from './ThemeToggle.style';

function toggleTheme() {
  const { dataset } = document.documentElement;
  const next = dataset['theme'] === 'dark' ? 'light' : 'dark';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';

  dataset['theme'] = next;

  if (next === systemTheme) {
    localStorage.removeItem('theme');
    return;
  }

  localStorage.setItem('theme', next);
}

function ThemeToggle() {
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (event: MediaQueryListEvent) => {
      if (localStorage.getItem('theme') === null) {
        document.documentElement.dataset['theme'] = event.matches
          ? 'dark'
          : 'light';
      }
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return (
    <ToggleButton
      type="button"
      onClick={toggleTheme}
      aria-label="다크 모드 전환"
    >
      <FiMoon className="theme-icon-light" />
      <FiSun className="theme-icon-dark" />
    </ToggleButton>
  );
}

export default ThemeToggle;
