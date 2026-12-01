import { useState } from 'react';
import { normalize } from './helpers/normalize';

const NAMES = ['Anna', 'Boris', 'Clara'];

export const useNameFilter = () => {
  const [text, setText] = useState('');
  const names = NAMES.filter((name) => normalize(name).includes(normalize(text)));
  return { text, names, setText };
};
