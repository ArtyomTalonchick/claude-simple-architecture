import { useThemeStore } from '../_stores/useThemeStore';

export const usePresenter = () => {
  const toggle = useThemeStore((state) => state.toggle);
  return { toggle };
};
