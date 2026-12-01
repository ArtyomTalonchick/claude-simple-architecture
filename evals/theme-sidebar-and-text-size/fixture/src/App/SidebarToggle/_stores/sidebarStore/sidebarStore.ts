import { createStore } from 'zustand/vanilla';

export type SidebarState = { isCollapsed: boolean };

export const sidebarStore = createStore<SidebarState>()(() => ({ isCollapsed: false }));
