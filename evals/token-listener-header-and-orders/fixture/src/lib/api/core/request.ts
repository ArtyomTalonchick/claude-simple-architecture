import { refreshOnce, type SendRefresh } from './refreshOnce';
import { session } from './session';

type RequestOptions = { method?: string; body?: unknown; refresh?: SendRefresh };

export const request = async (path: string, { method = 'GET', body, refresh }: RequestOptions = {}) => {
  const sendWith = (token: string | null) =>
    fetch(path, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  let response = await sendWith(session.accessToken);
  if (refresh && response.status === 401) {
    const token = await refreshOnce(refresh);
    if (token) response = await sendWith(token);
  }
  return { status: response.status, body: response.status === 204 ? null : await response.json() };
};
