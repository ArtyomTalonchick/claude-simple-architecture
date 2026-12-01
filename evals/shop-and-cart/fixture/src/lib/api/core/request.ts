import { HttpError } from '../../../utils/errors/HttpError';

export const request = async (path: string, init?: RequestInit) => {
  const response = await fetch(path, init);
  if (!response.ok) throw new HttpError(response.status);
  return response.status === 204 ? null : response.json();
};
