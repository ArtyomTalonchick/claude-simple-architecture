import { sidebarStore } from './sidebarStore';

export const toggleSidebarInStore = async () => {
  const isCollapsed = !sidebarStore.getState().isCollapsed;
  sidebarStore.setState({ isCollapsed });
  await fetch('/api/preferences/sidebar', { method: 'PUT', body: JSON.stringify({ isCollapsed }) });
};
