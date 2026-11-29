import { create } from 'zustand';

type SidebarState = { isOpen: boolean };

export const useSidebarStore = create<SidebarState>()(() => ({ isOpen: false }));
