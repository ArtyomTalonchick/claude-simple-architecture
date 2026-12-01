import { densityStore, type DensityState } from './densityStore';

export type Density = DensityState['density'];

export const setDensityInStore = (density: Density) => densityStore.setState({ density });
