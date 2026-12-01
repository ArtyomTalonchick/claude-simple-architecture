import { useSidebarStore } from '../../../stores/useSidebarStore';

export const usePresenter = () => {
  const isOpen = useSidebarStore((state) => state.isOpen);
  return { isOpen };
};
