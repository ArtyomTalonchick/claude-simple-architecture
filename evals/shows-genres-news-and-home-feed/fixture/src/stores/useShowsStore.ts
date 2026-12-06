import { create } from 'zustand';
import type { Show } from '../types/show';

type ShowsState = { shows: Show[]; failed: boolean };

export const useShowsStore = create<ShowsState>()(() => ({ shows: [], failed: false }));
