import { useMemo, useState, type ChangeEvent } from 'react';
import { debounce } from '../../../utils/debounce/debounce';
import { useCitiesStore } from '../_stores/useCitiesStore';
import { searchCities } from './_tasks/searchCities';

const SEARCH_DELAY = 300;

export const usePresenter = () => {
  const search = useMemo(() => debounce(searchCities, SEARCH_DELAY), []);
  const [query, setQuery] = useState('');
  const cities = useCitiesStore((state) => state.cities);
  const changeQuery = (event: ChangeEvent<HTMLInputElement>) => {
    const text = event.target.value;
    setQuery(text);
    search(text);
  };
  return { query, cities, changeQuery };
};
