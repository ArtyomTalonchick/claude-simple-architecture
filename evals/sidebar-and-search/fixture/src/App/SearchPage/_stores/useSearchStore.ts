import { create } from 'zustand';

type SearchState = { query: string; setQuery: (query: string) => void };

export const useSearchStore = create<SearchState>()((set) => ({
  query: '',
  setQuery: (query) => set({ query }),
}));

export const useHasQuery = () => useSearchStore((state) => state.query.length > 0);
