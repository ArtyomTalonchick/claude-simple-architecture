import { useEffect, useState, type ChangeEvent } from 'react';
import { useDebouncedValue } from '../../../utils/debounce/useDebouncedValue';
import { searchArticles } from './_tasks/searchArticles';

const DELAY = 300;

export const usePresenter = () => {
  const [query, setQuery] = useState('');
  const [titles, setTitles] = useState<string[]>([]);
  const settledQuery = useDebouncedValue(query, DELAY);
  useEffect(() => {
    searchArticles(settledQuery).then(setTitles);
  }, [settledQuery]);
  const changeQuery = (event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value);
  return { query, titles, changeQuery };
};
