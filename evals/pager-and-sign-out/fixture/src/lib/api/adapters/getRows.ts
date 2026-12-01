import { request } from '../core/request';

type RowsAnswer = { rows: string[]; pageCount: number };

export const getRows = async (page: number): Promise<RowsAnswer> => (await request(`/api/rows?page=${page}`)).body;
