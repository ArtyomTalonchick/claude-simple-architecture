import type { Product } from '../../../types/product';
import { request } from '../core/request';

export const postCartItem = async (product: Product) => {
  await request('/api/cart/items', { method: 'POST', body: JSON.stringify(product) });
};
