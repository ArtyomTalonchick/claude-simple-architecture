import type { User } from '../../../types/user';
import { request } from '../core/request';

export const postSession = async (name: string): Promise<User> =>
  (await request('/api/session', { method: 'POST', body: JSON.stringify({ name }) })).body;
