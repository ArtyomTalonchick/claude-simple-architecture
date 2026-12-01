import { useHelpStore } from '../../_stores/useHelpStore';

export const usePresenter = () => {
  const isOpen = useHelpStore((state) => state.isOpen);
  const toggle = useHelpStore((state) => state.toggle);
  return { label: isOpen ? 'Hide help' : 'Show help', toggle };
};
