import { fetchJson } from '../../lib/http/fetchJson';
import type { Product } from '../../types/product';
import { refreshCart } from './refreshCart';

export const addToCart = async (product: Product) => {
  await fetchJson('/api/cart/items', { method: 'POST', body: JSON.stringify(product) });
  await refreshCart();
};
