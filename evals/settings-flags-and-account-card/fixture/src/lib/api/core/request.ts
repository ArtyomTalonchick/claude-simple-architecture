type RequestOptions = { method?: string; body?: unknown };

export const request = async (path: string, { method = 'GET', body }: RequestOptions = {}) => {
  const response = await fetch(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return { status: response.status, body: await response.json() };
};
