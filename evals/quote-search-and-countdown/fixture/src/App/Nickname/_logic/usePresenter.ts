import { useState, type ChangeEvent } from 'react';
import { loadNickname } from './_tasks/loadNickname';

export const usePresenter = () => {
  const [name, setName] = useState('');
  const changeName = (event: ChangeEvent<HTMLInputElement>) => setName(event.target.value);
  const restore = () => setName(loadNickname());
  return { name, changeName, restore };
};
