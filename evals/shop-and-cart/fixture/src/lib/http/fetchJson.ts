import { HttpError } from '../errors/HttpError';

export const fetchJson = async <T>(url: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(url, init);
  if (!response.ok) throw new HttpError(response.status);
  return response.json();
};
