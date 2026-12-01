import { request } from '../core/request';

type BookAnswer = { title: string; genre: string };

export const getBooks = async (): Promise<BookAnswer[]> => (await request('/api/books')).body;
