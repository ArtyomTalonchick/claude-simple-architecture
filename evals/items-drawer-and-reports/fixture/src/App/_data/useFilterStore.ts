import { create } from 'zustand';

type FilterState = { query: string };

export const useFilterStore = create<FilterState>()(() => ({ query: '' }));
