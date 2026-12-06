export const watchColorScheme = (onChange: (isDark: boolean) => void) => {
  const query = window.matchMedia('(prefers-color-scheme: dark)');
  const onQueryChange = () => onChange(query.matches);
  onQueryChange();
  query.addEventListener('change', onQueryChange);
  return () => query.removeEventListener('change', onQueryChange);
};
