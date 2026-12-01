import { BookFilters } from './BookFilters/BookFilters';
import { BookTable } from './BookTable/BookTable';
import { usePresenter } from './_logic/usePresenter';

export const BooksPage = () => {
  const { hint, isExporting, onExport } = usePresenter();
  return (
    <main>
      <h1>Books</h1>
      <p>{hint}</p>
      <BookFilters />
      <BookTable />
      <button disabled={isExporting} onClick={onExport}>
        Export
      </button>
    </main>
  );
};
