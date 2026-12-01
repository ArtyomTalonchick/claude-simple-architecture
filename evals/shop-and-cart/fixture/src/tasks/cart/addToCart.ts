import { postCartItem } from '../../lib/api';
import type { Product } from '../../types/product';
import { refreshCart } from './refreshCart';

export const addToCart = async (product: Product) => {
  await postCartItem(product);
  await refreshCart();
};
