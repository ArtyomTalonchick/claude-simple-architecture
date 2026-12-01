import { request } from '../core/request';

export const getArticles = async (): Promise<string[]> => (await request('/api/articles')).body;
