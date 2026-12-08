import type { Order } from '../../../types/order';
import { request } from '../core/request';
import { postTokenRefresh } from './postTokenRefresh';

type RawOrder = { id: string; order_number: number };

export const getOrders = async (): Promise<Order[]> => {
  const answer = await request('/api/orders', { refresh: postTokenRefresh });
  if (answer.status !== 200) throw new Error(`The orders were not loaded: ${answer.status}`);
  const raw: RawOrder[] = answer.body;
  return raw.map((order) => ({ id: order.id, number: order.order_number }));
};
