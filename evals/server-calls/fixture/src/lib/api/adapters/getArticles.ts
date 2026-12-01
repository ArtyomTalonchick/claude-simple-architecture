import { request } from '../core/request';

export const getArticles = async (section: string): Promise<string[]> =>
  (await request(`/api/articles?section=${section}`)).body;
