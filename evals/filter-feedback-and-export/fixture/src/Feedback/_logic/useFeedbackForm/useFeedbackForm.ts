import { useState } from 'react';
import { sendFeedback } from './sendFeedback';
import { trimText } from './trimText';

export const useFeedbackForm = () => {
  const [text, setText] = useState('');
  const [isSent, setIsSent] = useState(false);
  const send = async () => {
    await sendFeedback(trimText(text));
    setIsSent(true);
  };
  return { text, isSent, setText, send };
};
