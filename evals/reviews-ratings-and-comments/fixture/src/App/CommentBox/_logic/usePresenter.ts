import { useState, type ChangeEvent } from 'react';
import { sendComment } from './_tasks/sendComment';

export const usePresenter = (productId: string) => {
  const [text, setText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const changeText = (event: ChangeEvent<HTMLTextAreaElement>) => setText(event.target.value);
  const send = async () => {
    setIsSending(true);
    try {
      const isSent = await sendComment(productId, text);
      if (isSent) {
        setText('');
      }
    } finally {
      setIsSending(false);
    }
  };
  return { text, isSending, changeText, send };
};
