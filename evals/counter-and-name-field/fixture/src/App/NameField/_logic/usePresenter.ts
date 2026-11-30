import { useState, type ChangeEvent } from 'react';
import { capitalize } from '../../../utils/text/capitalize';

export const usePresenter = () => {
  const [name, setName] = useState('');
  const onChange = (event: ChangeEvent<HTMLInputElement>) => setName(event.target.value);
  return { name, preview: capitalize(name.trim()), onChange };
};
