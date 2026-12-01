import { create } from 'zustand';

type DrawerState = { isOpen: boolean };

export const useDrawerStore = create<DrawerState>()(() => ({ isOpen: false }));
