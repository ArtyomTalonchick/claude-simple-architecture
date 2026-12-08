import type { BookRow } from '../../../../../lib/api';
import type { Book } from '../../../types';

export const toBook = (row: BookRow): Book => ({ id: row.book_id, title: row.book_title.trim() });
