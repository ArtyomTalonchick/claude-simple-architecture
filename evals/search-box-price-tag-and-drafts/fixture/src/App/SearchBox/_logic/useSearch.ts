import { useState } from 'react';
import { toQuery } from './_utils/toQuery';

// the text of the search field as typed, and the query made of it
export const useSearch = () => {
  const [text, setText] = useState('');
  return { text, setText, query: toQuery(text) };
};
