import { useEffect, useState } from 'react';
import { watchColorScheme } from '../core/watchColorScheme';

type Theme = 'light' | 'dark';

const SAVED_THEME_KEY = 'theme';

export const useTheme = (): Theme => {
  const [systemTheme, setSystemTheme] = useState<Theme>('light');
  useEffect(() => watchColorScheme((isDark) => setSystemTheme(isDark ? 'dark' : 'light')), []);
  const saved = localStorage.getItem(SAVED_THEME_KEY);
  return saved === 'light' || saved === 'dark' ? saved : systemTheme;
};
