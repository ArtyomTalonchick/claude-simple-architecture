import { useHelpStore } from '../../_stores/useHelpStore';

export const usePresenter = () => {
  const isOpen = useHelpStore((state) => state.isOpen);
  return { isOpen };
};
