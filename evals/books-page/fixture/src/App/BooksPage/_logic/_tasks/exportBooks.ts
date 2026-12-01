import { getBooks, postExport } from '../../../../lib/api';
import { toCsvRow } from './toCsvRow';

export const exportBooks = async () => {
  const books = await getBooks();
  await postExport(books.map(toCsvRow).join('\n'));
};
