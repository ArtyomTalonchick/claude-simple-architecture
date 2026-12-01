import { request } from '../core/request';

export const postReservation = async (items: string[]): Promise<{ id: string }> =>
  (await request(`${process.env.PLATFORM_URL}/reservations`, { method: 'POST', body: JSON.stringify({ items }) })).body;
