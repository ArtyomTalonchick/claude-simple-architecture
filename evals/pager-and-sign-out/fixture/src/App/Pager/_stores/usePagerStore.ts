import { create } from 'zustand';

type PagerState = { page: number; pageCount: number; rows: string[] };

export const usePagerStore = create<PagerState>()(() => ({ page: 1, pageCount: 1, rows: [] }));
