import { useSidebarStore } from '../_stores/useSidebarStore';

export const toggleSidebar = () => {
  const { isOpen, open, close } = useSidebarStore.getState();
  if (isOpen) {
    close();
  } else {
    open();
  }
};
