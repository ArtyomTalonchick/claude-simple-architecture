import { request } from '../core/request';

export const postCartPayment = async () => {
  await request('/api/cart/payment', { method: 'POST' });
};
