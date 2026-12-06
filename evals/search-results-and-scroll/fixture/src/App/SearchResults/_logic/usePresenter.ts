import { useRef, useState } from 'react';
import { scrollToStart } from '../../../lib/scroll';

export const usePresenter = () => {
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLOListElement>(null);
  const results = Array.from({ length: 20 }, (_, i) => `Result ${(page - 1) * 20 + i + 1}`);

  const showNext = () => {
    setPage(page + 1);
    if (listRef.current) scrollToStart(listRef.current);
  };

  return { listRef, listLabel: `Results, page ${page}`, results, showNext };
};
