import { request } from '../core/request';
import type { SendRefresh } from './configureApiSession';

type RawTokens = { access_token: string; refresh_token: string };

export const postSessionRefresh: SendRefresh = async (refreshToken) => {
  const answer = await request('/api/session/refresh', { method: 'POST', body: { refreshToken } });
  if (answer.status === 401 || answer.status === 400) return null;
  if (answer.status !== 200) throw new Error(`The session was not refreshed: ${answer.status}`);
  const raw: RawTokens = answer.body;
  return { accessToken: raw.access_token, refreshToken: raw.refresh_token };
};
