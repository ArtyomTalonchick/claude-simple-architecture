import { useState, type ChangeEvent } from 'react';
import { submitAnswer } from './_tasks/submitAnswer';

const QUESTION = { id: 'largest-ocean', text: 'Which ocean is the largest?' };

export const usePresenter = () => {
  const [answer, setAnswer] = useState('');
  const [isSending, setIsSending] = useState(false);
  const changeAnswer = (event: ChangeEvent<HTMLInputElement>) => setAnswer(event.target.value);
  const send = async () => {
    setIsSending(true);
    try {
      await submitAnswer(QUESTION.id, answer);
    } finally {
      setIsSending(false);
    }
  };
  return { question: QUESTION.text, answer, isSending, changeAnswer, send };
};
