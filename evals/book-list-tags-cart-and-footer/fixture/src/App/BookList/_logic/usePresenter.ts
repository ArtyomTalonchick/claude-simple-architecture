import { useEffect, useState } from 'react';
import type { Book } from '../types';
import { loadBooks } from './_tasks/loadBooks';

export const usePresenter = () => {
  const [books, setBooks] = useState<Book[]>([]);
  useEffect(() => {
    loadBooks().then(setBooks);
  }, []);
  return { books };
};
