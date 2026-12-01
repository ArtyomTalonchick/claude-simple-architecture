import { request } from '../core/request';

export const postFeedback = async (text: string) => {
  await request('/api/feedback', { method: 'POST', body: JSON.stringify({ text }) });
};
