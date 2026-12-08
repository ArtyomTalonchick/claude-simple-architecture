import type { SendRefresh } from '../core/refreshOnce';
import { request } from '../core/request';

type RawRefresh = { access_token: string };

export const postTokenRefresh: SendRefresh = async () => {
  const answer = await request('/api/session/refresh', { method: 'POST' });
  if (answer.status === 401) return null;
  if (answer.status !== 200) throw new Error(`The token was not refreshed: ${answer.status}`);
  const raw: RawRefresh = answer.body;
  return raw.access_token;
};
