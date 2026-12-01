import { request } from '../core/request';

export const getReportRows = async (): Promise<string[][]> => (await request('/api/report')).body;
