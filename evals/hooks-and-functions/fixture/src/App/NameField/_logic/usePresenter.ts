import { useState, type ChangeEvent } from 'react';
import { loadSavedName } from './loadSavedName';

export const usePresenter = () => {
  const [name, setName] = useState('');
  const changeName = (event: ChangeEvent<HTMLInputElement>) => setName(event.target.value);
  const restore = () => setName(loadSavedName());
  return { name, changeName, restore };
};
