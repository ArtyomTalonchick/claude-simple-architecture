import { useState, type ChangeEvent } from 'react';
import { sampleContacts } from '../../../testing/contactFixtures';

export const usePresenter = () => {
  const [query, setQuery] = useState('');
  const changeQuery = (event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value);
  const text = query.trim().toLowerCase();
  const rows = sampleContacts.filter((contact) => contact.name.toLowerCase().includes(text));
  return { query, rows, changeQuery };
};
