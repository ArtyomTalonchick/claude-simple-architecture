import { useState } from 'react';
import { getQuote } from '../../../lib/api';

export const usePresenter = () => {
  const [text, setText] = useState('');
  const refresh = async () => {
    const answer = await getQuote();
    setText(answer.text);
  };
  return { text, refresh };
};
