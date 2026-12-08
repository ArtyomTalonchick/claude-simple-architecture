import { useState, type ChangeEvent } from 'react';
import { sendInvite } from './_tasks/sendInvite';

export const usePresenter = () => {
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [isSending, setIsSending] = useState(false);
  const changeEmail = (event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value);
  const changeNote = (event: ChangeEvent<HTMLTextAreaElement>) => setNote(event.target.value);
  const send = async () => {
    setIsSending(true);
    try {
      await sendInvite(email, note);
    } finally {
      setIsSending(false);
    }
  };
  return { email, note, isSending, changeEmail, changeNote, send };
};
