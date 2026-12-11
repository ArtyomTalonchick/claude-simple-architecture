import { useState, type ChangeEvent } from 'react';
import { highlightMatch } from './highlightMatch';
import { trimQuery } from './_utils/trimQuery';

const CITIES = ['Berlin', 'Lisbon', 'Oslo'];

export const usePresenter = () => {
  const [query, setQuery] = useState('');
  const changeQuery = (event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value);
  const needle = trimQuery(query);
  const results = CITIES.filter((city) => city.toLowerCase().includes(needle)).map((city) => ({
    key: city,
    ...highlightMatch(city, needle),
  }));
  return { query, changeQuery, results };
};
