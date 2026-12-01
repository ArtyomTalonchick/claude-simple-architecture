import { request } from '../core/request';

export const deleteSession = async () => {
  await request('/api/session', { method: 'DELETE' });
};
