import { setDensityInStore, useDensity, type Density } from '../_stores/densityStore/index';

const OPTIONS: { value: Density; label: string }[] = [
  { value: 'compact', label: 'Compact' },
  { value: 'comfortable', label: 'Comfortable' },
];

export const usePresenter = () => {
  const density = useDensity();
  const options = OPTIONS.map((option) => ({ ...option, isActive: option.value === density }));
  return { options, select: setDensityInStore };
};
