import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useSearch } from './useSearch';

export const usePresenter = () => {
  const { text, setText, query } = useSearch();
  const [submitted, setSubmitted] = useState<string | null>(null);
  const onChange = (event: ChangeEvent<HTMLInputElement>) => setText(event.target.value);
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(query ? `Searching for "${query}"` : null);
  };
  return { text, onChange, onSubmit, submitted };
};
