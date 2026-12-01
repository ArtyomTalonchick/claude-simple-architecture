import { useState, type ChangeEvent } from 'react';

export const usePresenter = () => {
  const [title, setTitle] = useState('');
  const changeTitle = (event: ChangeEvent<HTMLInputElement>) => setTitle(event.target.value);
  return { title, changeTitle };
};
