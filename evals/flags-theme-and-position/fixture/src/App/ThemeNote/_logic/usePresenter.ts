import { useTheme } from '../../../lib/theme';

export const usePresenter = () => {
  const theme = useTheme();
  return { text: theme === 'dark' ? 'The dark theme is on' : 'The light theme is on' };
};
