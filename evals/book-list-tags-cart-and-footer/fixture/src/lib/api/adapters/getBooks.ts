import { request } from '../core/request';

export type BookRow = { book_id: string; book_title: string };

export const getBooks = async () => {
  const { body } = await request('/api/books');
  return body as BookRow[];
};
