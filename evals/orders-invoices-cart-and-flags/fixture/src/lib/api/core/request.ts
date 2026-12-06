export const request = async (path: string, method = 'GET') => {
  const response = await fetch(path, { method });
  return { status: response.status, body: response.status === 204 ? null : await response.json() };
};
