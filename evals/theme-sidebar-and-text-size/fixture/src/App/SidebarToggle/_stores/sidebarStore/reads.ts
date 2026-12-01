import { useStore } from 'zustand';
import { sidebarStore, type SidebarState } from './sidebarStore';

const isSidebarCollapsed = (state: SidebarState) => state.isCollapsed;
export const getIsSidebarCollapsed = () => isSidebarCollapsed(sidebarStore.getState());
export const useIsSidebarCollapsed = () => useStore(sidebarStore, isSidebarCollapsed);
