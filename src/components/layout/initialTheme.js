{
  const readSavedTheme = () => {
    try {
      return localStorage.getItem('theme');
    } catch {
      return 'system';
    }
  };

  const themes = ['dark', 'light'];
  const saved = readSavedTheme();
  const theme =
    themes.find(name => name === saved) ??
    themes.find(name => matchMedia(`(prefers-color-scheme: ${name})`).matches);

  Object.assign(document.documentElement.dataset, { theme });
}
