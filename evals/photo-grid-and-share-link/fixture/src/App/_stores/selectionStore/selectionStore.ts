import { createStore } from 'zustand/vanilla';

export type SelectionState = { selectedIds: string[] };

export const selectionStore = createStore<SelectionState>()(() => ({ selectedIds: [] }));
