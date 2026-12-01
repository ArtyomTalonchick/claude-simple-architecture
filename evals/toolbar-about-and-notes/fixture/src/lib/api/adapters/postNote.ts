import { request } from '../core/request';

export const postNote = async (text: string) => {
  await request('/api/notes', { method: 'POST', body: JSON.stringify({ text }) });
};
