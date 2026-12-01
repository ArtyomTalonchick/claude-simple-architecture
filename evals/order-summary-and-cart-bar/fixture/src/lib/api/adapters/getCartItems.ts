import type { CartItem } from '../../../types/cartItem';
import { request } from '../core/request';

export const getCartItems = async (): Promise<CartItem[]> => (await request('/api/cart')).body;
