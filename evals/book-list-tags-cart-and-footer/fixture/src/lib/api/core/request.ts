export const request = async (path: string, init?: RequestInit) => {
  const response = await fetch(path, init);
  return { status: response.status, body: response.status === 204 ? null : await response.json() };
};
