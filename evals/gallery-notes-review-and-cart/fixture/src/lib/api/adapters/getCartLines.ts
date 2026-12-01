import { request } from '../core/request';

type CartLineAnswer = { id: string; title: string };

export const getCartLines = async (): Promise<CartLineAnswer[]> => (await request('/api/cart')).body;
