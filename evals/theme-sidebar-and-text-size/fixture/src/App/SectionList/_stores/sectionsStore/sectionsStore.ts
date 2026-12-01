import { createStore } from 'zustand/vanilla';

export type SectionsState = { openSectionIds: string[] };

export const sectionsStore = createStore<SectionsState>()(() => ({ openSectionIds: [] }));
