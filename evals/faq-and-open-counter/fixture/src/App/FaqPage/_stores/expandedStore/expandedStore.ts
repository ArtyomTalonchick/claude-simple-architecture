import { createStore } from 'zustand/vanilla';

export type ExpandedState = { expandedIds: string[] };

export const expandedStore = createStore<ExpandedState>()(() => ({ expandedIds: [] }));
