import { getBooks } from '../../../../../lib/api';
import { toBook } from './toBook';

export const loadBooks = async () => {
  const rows = await getBooks();
  return rows.map(toBook);
};
