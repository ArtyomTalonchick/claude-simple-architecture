import { create } from 'zustand';

type HeadlinesState = { headlines: string[] };

export const useHeadlinesStore = create<HeadlinesState>()(() => ({ headlines: [] }));
