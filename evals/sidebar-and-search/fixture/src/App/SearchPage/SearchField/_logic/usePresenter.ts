import type { ChangeEvent } from 'react';
import { useHasQuery, useSearchStore } from '../../_stores/useSearchStore';

export const usePresenter = () => {
  const query = useSearchStore((state) => state.query);
  const setQuery = useSearchStore((state) => state.setQuery);
  const hasQuery = useHasQuery();
  const changeQuery = (event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value);
  const clear = () => setQuery('');
  return { query, hasQuery, changeQuery, clear };
};
