import { useSidebarStore } from '../_stores/useSidebarStore';
import { toggleSidebar } from './toggleSidebar';

export const usePresenter = () => {
  const isOpen = useSidebarStore((state) => state.isOpen);
  return { isOpen, toggle: toggleSidebar };
};
