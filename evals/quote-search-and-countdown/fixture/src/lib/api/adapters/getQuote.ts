import { request } from '../core/request';

type QuoteAnswer = { text: string };

export const getQuote = async (): Promise<QuoteAnswer> => (await request('/api/quote')).body;
