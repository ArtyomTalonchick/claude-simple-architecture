import { useState } from 'react';
import { sendFeedback } from './sendFeedback';

export const useSendFeedback = () => {
  const [isSending, setIsSending] = useState(false);
  const send = async (text: string) => {
    setIsSending(true);
    try {
      await sendFeedback(text);
    } finally {
      setIsSending(false);
    }
  };
  return { isSending, send };
};
