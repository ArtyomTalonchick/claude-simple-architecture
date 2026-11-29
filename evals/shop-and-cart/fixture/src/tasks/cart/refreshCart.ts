import { fetchJson } from '../../lib/http/fetchJson';
import { useCartStore } from '../../stores/useCartStore';
import type { Product } from '../../types/product';

export const refreshCart = async () => {
  const items = await fetchJson<Product[]>('/api/cart/items');
  useCartStore.setState({ items });
};
