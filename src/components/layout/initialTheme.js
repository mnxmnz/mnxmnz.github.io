{
  const themes = ['dark', 'light'];
  let saved = '';

  try {
    saved = String(localStorage.getItem('theme'));
  } catch {
    // 저장소를 막은 브라우저에서는 시스템 설정을 따른다.
  }

  const theme =
    themes.find(name => name === saved) ??
    themes.find(name => matchMedia(`(prefers-color-scheme: ${name})`).matches);

  Object.assign(document.documentElement.dataset, { theme });
}
