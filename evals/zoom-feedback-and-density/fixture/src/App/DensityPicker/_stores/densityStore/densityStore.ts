import { createStore } from 'zustand/vanilla';

export type DensityState = { density: 'compact' | 'comfortable' };

export const densityStore = createStore<DensityState>()(() => ({ density: 'comfortable' }));
