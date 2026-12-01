import { useEffect } from 'react';
import { usePagerStore } from '../_stores/usePagerStore';
import { goToPage } from './_tasks/goToPage';
import { nextPage } from './_tasks/nextPage';

export const usePresenter = () => {
  const rows = usePagerStore((state) => state.rows);
  const isLastPage = usePagerStore((state) => state.page >= state.pageCount);
  useEffect(() => {
    goToPage(1);
  }, []);
  return { rows, isLastPage, next: nextPage };
};
