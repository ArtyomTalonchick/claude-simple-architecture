import { toggleThemeInStore, useIsDarkTheme } from '../_stores/themeStore/index';

export const usePresenter = () => {
  const isDark = useIsDarkTheme();
  return { label: isDark ? 'Switch to light' : 'Switch to dark', toggle: toggleThemeInStore };
};
