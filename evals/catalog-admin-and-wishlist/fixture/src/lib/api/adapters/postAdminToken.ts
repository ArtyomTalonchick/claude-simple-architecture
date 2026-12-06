import { request } from '../core/request';

export const postAdminToken = async (token: string) => {
  const answer = await request('/api/admin/token', 'POST', { token });
  return answer.status === 200;
};
