import { request } from '../core/request';

export const getCities = async (query: string): Promise<string[]> =>
  (await request(`/api/cities?query=${encodeURIComponent(query)}`)).body;
