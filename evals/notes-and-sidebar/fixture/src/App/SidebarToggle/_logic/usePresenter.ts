import { useSidebarStore } from '../../../stores/useSidebarStore';

export const usePresenter = () => {
  const isOpen = useSidebarStore((state) => state.isOpen);
  const toggle = () => useSidebarStore.setState({ isOpen: !isOpen });
  return { label: isOpen ? 'Hide the menu' : 'Show the menu', toggle };
};
