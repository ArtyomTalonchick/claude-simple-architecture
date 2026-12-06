export const getJson = async (path: string) => {
  const response = await fetch(path);
  return { status: response.status, body: await response.json() };
};
