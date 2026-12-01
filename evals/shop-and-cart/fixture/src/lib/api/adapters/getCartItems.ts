import type { Product } from '../../../types/product';
import { request } from '../core/request';

export const getCartItems = async (): Promise<Product[]> => request('/api/cart/items');
