import { useState, type ChangeEvent } from 'react';

export const useSearchBar = () => {
  const [query, setQuery] = useState('');
  const [isHintOpen, setIsHintOpen] = useState(false);
  const changeQuery = (event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value);
  const clearQuery = () => setQuery('');
  const toggleHint = () => setIsHintOpen((value) => !value);
  return { query, changeQuery, clearQuery, isHintOpen, toggleHint };
};
