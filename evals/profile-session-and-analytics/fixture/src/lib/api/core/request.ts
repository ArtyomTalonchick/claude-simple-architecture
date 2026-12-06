import { refreshOnce } from './refreshOnce';
import { session } from './session';

type RequestOptions = { method?: string; body?: unknown; withSession?: boolean };

export const request = async (path: string, { method = 'GET', body, withSession = false }: RequestOptions = {}) => {
  const sendWith = (token: string | null) =>
    fetch(path, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  let response = await sendWith(withSession ? (session.given?.readAccessToken() ?? null) : null);
  if (withSession && response.status === 401) {
    const token = await refreshOnce();
    if (token) response = await sendWith(token);
  }
  return { status: response.status, body: response.status === 204 ? null : await response.json() };
};
