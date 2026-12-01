import { useStore } from 'zustand';
import { densityStore, type DensityState } from './densityStore';

// how close the rows of a list stand
const density = (state: DensityState) => state.density;
export const getDensity = () => density(densityStore.getState());
export const useDensity = () => useStore(densityStore, density);
