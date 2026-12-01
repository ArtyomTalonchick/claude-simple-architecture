import { useState, type ChangeEvent } from 'react';
import { saveNote } from './_tasks/saveNote';

export const usePresenter = () => {
  const [text, setText] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const changeText = (event: ChangeEvent<HTMLInputElement>) => setText(event.target.value);
  const save = async () => {
    setIsSaving(true);
    try {
      await saveNote(text);
    } finally {
      setIsSaving(false);
    }
  };
  return { text, isSaving, changeText, save };
};
