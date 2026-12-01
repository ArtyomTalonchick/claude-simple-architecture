import type { ChangeEvent } from 'react';
import { useSearchStore } from '../../_stores/useSearchStore';

export const usePresenter = () => {
  const query = useSearchStore((state) => state.query);
  const setQuery = useSearchStore((state) => state.setQuery);
  const changeQuery = (event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value);
  return { query, changeQuery };
};
