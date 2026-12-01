import { request } from '../core/request';

export const getArticles = async (query: string): Promise<string[]> =>
  (await request(`/api/articles?query=${encodeURIComponent(query)}`)).body;
