import { request } from '../core/request';

export const postReport = async (text: string) => {
  const answer = await request('/api/reports', { method: 'POST', body: text });
  return answer.status < 400;
};
