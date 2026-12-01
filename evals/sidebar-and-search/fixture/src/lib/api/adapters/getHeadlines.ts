import { request } from '../core/request';

export const getHeadlines = async (): Promise<string[]> => (await request('/api/headlines')).body;
