import { request } from '../core/request';

export const postCharge = async (total: number) => {
  await request(`${process.env.PLATFORM_URL}/charges`, { method: 'POST', body: JSON.stringify({ total }) });
};
