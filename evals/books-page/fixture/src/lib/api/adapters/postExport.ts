import { request } from '../core/request';

export const postExport = async (csv: string) => {
  await request('/api/exports', { method: 'POST', body: csv });
};
