import { useEffect, useState, type ChangeEvent } from 'react';

const NARROW_WIDTH = 600;

export const useSearchBar = () => {
  const [query, setQuery] = useState('');
  const [isNarrow, setIsNarrow] = useState(() => window.innerWidth < NARROW_WIDTH);
  useEffect(() => {
    const onResize = () => setIsNarrow(window.innerWidth < NARROW_WIDTH);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  const changeQuery = (event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value);
  const clearQuery = () => setQuery('');
  return { query, changeQuery, clearQuery, isNarrow };
};
