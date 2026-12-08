import { formatCount } from './utils/formatCount';
import { useCartCount } from './utils/useCartCount';

export const usePresenter = () => {
  const { count, add } = useCartCount();
  return { label: formatCount(count), add };
};
