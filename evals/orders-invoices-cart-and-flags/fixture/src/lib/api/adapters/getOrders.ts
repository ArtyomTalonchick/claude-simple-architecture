import { request } from '../core/request';

type RawOrder = { id: string; total_cents: number };

export const getOrders = async () => {
  const answer = await request('/api/orders');
  if (answer.status !== 200) throw new Error(`The orders were not loaded: ${answer.status}`);
  return (answer.body as RawOrder[]).map((order) => ({ id: order.id, total: order.total_cents / 100 }));
};
