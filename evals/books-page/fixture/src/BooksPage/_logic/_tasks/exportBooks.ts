import { toCsvRow, type BookRow } from './toCsvRow';

export const exportBooks = async () => {
  const response = await fetch('/api/books');
  const books: BookRow[] = await response.json();
  const csv = books.map(toCsvRow).join('\n');
  await fetch('/api/exports', { method: 'POST', body: csv });
};
