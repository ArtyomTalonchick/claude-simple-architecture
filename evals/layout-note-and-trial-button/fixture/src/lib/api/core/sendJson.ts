import { toTrial } from '../adapters/toTrial';

export const sendJson = async (path: string, body: unknown) => {
  const response = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (response.status !== 201) throw new Error(`The request failed: ${response.status}`);
  return toTrial(await response.json());
};
