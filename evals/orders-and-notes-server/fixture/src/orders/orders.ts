import { Hono } from 'hono';
import { chargeCard } from './_logic/_tasks/chargeCard';
import { reserveItems } from './_logic/_tasks/reserveItems';

export const orders = new Hono().post('/', async (c) => {
  const order = await c.req.json<{ items: string[]; total: number }>();
  const reservation = await reserveItems(order.items);
  if (order.total > 0) await chargeCard(order.total);
  return c.json({ reservation }, 201);
});
