import { useState, type ChangeEvent } from 'react';
import { useSendFeedback } from './_tasks/useSendFeedback';

export const usePresenter = () => {
  const [text, setText] = useState('');
  const { isSending, send } = useSendFeedback();
  const changeText = (event: ChangeEvent<HTMLTextAreaElement>) => setText(event.target.value);
  const submit = () => send(text);
  return { text, isSending, changeText, submit };
};
