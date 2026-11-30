import { useState } from 'react';
import { fetchJson } from '../../lib/http/fetchJson';

type QuoteAnswer = { text: string };

export const usePresenter = () => {
  const [text, setText] = useState('');
  const refresh = async () => {
    const answer = await fetchJson<QuoteAnswer>('/api/quote');
    setText(answer.text);
  };
  return { text, refresh };
};
