import { useState, type ChangeEvent } from 'react';
import { setFeedbackTextInStore, useFeedbackText } from '../_stores/feedbackStore/index';
import { sendFeedback } from './_tasks/sendFeedback';

export const usePresenter = () => {
  const text = useFeedbackText();
  const [isSending, setIsSending] = useState(false);
  const onChange = (event: ChangeEvent<HTMLTextAreaElement>) => setFeedbackTextInStore(event.target.value);
  const onSend = async () => {
    setIsSending(true);
    try {
      await sendFeedback();
    } finally {
      setIsSending(false);
    }
  };
  return { text, isSending, onChange, onSend };
};
