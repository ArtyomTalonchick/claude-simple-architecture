import { request } from '../core/request';

export const postSubscription = async (email: string) => {
  await request('/api/subscriptions', { method: 'POST', body: JSON.stringify({ email }) });
};
