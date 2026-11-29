import { create } from 'zustand';

type HeadlinesState = { headlines: string[]; load: () => Promise<void> };

export const useHeadlinesStore = create<HeadlinesState>()((set) => ({
  headlines: [],
  load: async () => {
    const response = await fetch('/api/headlines');
    set({ headlines: await response.json() });
  },
}));
