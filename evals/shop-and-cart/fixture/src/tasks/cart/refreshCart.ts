import { getCartItems } from '../../lib/api';
import { useCartStore } from '../../stores/useCartStore';

export const refreshCart = async () => {
  const items = await getCartItems();
  useCartStore.setState({ items });
};
