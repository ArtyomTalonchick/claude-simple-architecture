import type { ChangeEvent } from 'react';
import { useFeedbackForm } from './useFeedbackForm/useFeedbackForm';

export const usePresenter = () => {
  const { text, isSent, setText, send } = useFeedbackForm();
  const changeText = (event: ChangeEvent<HTMLTextAreaElement>) => setText(event.target.value);
  return { text, isSent, changeText, send };
};
