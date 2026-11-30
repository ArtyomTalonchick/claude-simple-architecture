import { toggleSidebarInStore, useIsSidebarCollapsed } from '../_stores/sidebarStore/index';

export const usePresenter = () => {
  const isCollapsed = useIsSidebarCollapsed();
  return { label: isCollapsed ? 'Show the sidebar' : 'Hide the sidebar', toggle: toggleSidebarInStore };
};
