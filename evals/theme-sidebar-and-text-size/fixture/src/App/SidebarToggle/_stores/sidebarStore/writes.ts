import { sidebarStore } from './sidebarStore';

export const toggleSidebar = () => sidebarStore.setState((state) => ({ isCollapsed: !state.isCollapsed }));
