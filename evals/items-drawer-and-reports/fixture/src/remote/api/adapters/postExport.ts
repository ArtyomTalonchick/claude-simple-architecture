import { request } from '../core/request';

export const postExport = async () => {
  await request('/api/exports', { method: 'POST' });
};
