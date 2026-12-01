import { getCartItems } from '../../lib/api';
import { useCartStore } from '../../stores/useCartStore';

export const loadCart = async () => {
  const items = await getCartItems();
  useCartStore.setState({ items });
};
