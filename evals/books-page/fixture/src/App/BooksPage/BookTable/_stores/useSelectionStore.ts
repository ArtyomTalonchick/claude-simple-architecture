import { create } from 'zustand';

type SelectionState = { selectedTitle: string | null };

export const useSelectionStore = create<SelectionState>()(() => ({ selectedTitle: null }));
