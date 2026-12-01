import { request } from '../core/request';

export const postNote = async (text: string): Promise<{ id: string; text: string }> =>
  (await request(`${process.env.PLATFORM_URL}/notes`, { method: 'POST', body: JSON.stringify({ text }) })).body;
