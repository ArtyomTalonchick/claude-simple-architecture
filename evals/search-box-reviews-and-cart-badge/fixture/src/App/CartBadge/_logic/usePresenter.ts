import { formatCount } from './_utils/formatCount';
import { useCartCount } from './_utils/useCartCount';

export const usePresenter = () => {
  const { count, add } = useCartCount();
  return { label: formatCount(count), add };
};
