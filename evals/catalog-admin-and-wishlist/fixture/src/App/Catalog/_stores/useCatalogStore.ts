import { create } from 'zustand';

type CatalogState = { shows: string[] };

export const useCatalogStore = create<CatalogState>()(() => ({ shows: [] }));
