import { useCartStore } from '../_stores/useCartStore';

export const clearCart = () => {
  useCartStore.setState({ items: [] });
};
