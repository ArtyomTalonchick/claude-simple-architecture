import { request } from '../core/request';

export const postReport = async () => {
  await request('/api/reports', { method: 'POST' });
};
