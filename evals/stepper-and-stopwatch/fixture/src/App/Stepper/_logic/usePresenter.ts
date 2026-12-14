import { formatCount } from './_utils/formatCount';
import { useStepper } from './useStepper';

export const usePresenter = () => {
  const { count, increase, decrease } = useStepper();
  return { label: formatCount(count), increase, decrease };
};
