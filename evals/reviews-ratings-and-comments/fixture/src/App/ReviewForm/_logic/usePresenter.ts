import { useState, type ChangeEvent } from 'react';
import { submitReview } from './_tasks/submitReview';

export const usePresenter = (productId: string) => {
  const [stars, setStars] = useState(5);
  const [text, setText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const changeStars = (event: ChangeEvent<HTMLSelectElement>) => setStars(Number(event.target.value));
  const changeText = (event: ChangeEvent<HTMLTextAreaElement>) => setText(event.target.value);
  const send = async () => {
    setIsSending(true);
    try {
      await submitReview(productId, stars, text);
      setText('');
    } finally {
      setIsSending(false);
    }
  };
  return { stars, text, isSending, changeStars, changeText, send };
};
