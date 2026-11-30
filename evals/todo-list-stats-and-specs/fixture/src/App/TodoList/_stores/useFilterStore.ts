import { create } from 'zustand';

type FilterState = { hidesDone: boolean };

export const useFilterStore = create<FilterState>()(() => ({ hidesDone: false }));
