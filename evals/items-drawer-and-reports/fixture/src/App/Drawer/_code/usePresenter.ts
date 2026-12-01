import { useDrawerStore } from '../../_data/useDrawerStore';

export const usePresenter = () => {
  const isOpen = useDrawerStore((state) => state.isOpen);
  const toggle = () => useDrawerStore.setState((state) => ({ isOpen: !state.isOpen }));
  return { isOpen, toggle };
};
