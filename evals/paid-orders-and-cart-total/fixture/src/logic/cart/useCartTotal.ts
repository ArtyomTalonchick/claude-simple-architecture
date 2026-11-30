import { useCartStore } from '../../stores/useCartStore';

export const useCartTotal = () =>
  useCartStore((state) => state.items.reduce((sum, item) => sum + item.cents * item.count, 0));
