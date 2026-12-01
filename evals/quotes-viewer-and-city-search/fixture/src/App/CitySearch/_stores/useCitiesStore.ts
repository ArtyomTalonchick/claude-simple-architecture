import { create } from 'zustand';

type CitiesState = { cities: string[] };

export const useCitiesStore = create<CitiesState>()(() => ({ cities: [] }));
