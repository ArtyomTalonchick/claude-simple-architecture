import { create } from 'zustand';
import type { Genre } from '../types';

type FiltersState = { genre: Genre };

export const useFiltersStore = create<FiltersState>()(() => ({ genre: 'all' }));
