import { useCartStore } from '../../stores/useCartStore';
import type { CartItem } from '../../types/cartItem';

export const loadCart = async () => {
  const response = await fetch('/api/cart');
  const items: CartItem[] = await response.json();
  useCartStore.setState({ items });
};
