import { create } from 'zustand';

type HelpState = { isOpen: boolean; toggle: () => void };

export const useHelpStore = create<HelpState>()((set) => ({
  isOpen: false,
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
}));
