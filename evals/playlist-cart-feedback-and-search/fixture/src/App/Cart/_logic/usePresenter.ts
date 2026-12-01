import { useCartStore } from '../_stores/useCartStore';
import { clearCart } from './clearCart';

export const usePresenter = () => {
  const items = useCartStore((state) => state.items);
  return { items, clear: clearCart };
};
