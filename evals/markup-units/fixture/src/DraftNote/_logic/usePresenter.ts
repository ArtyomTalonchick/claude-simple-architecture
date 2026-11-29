import { useState, type ChangeEvent } from 'react';

export const usePresenter = () => {
  const [draft, setDraft] = useState('');
  const [pinned, setPinned] = useState('');
  const changeDraft = (event: ChangeEvent<HTMLTextAreaElement>) => setDraft(event.target.value);
  const pin = () => setPinned(draft);
  const clear = () => setDraft('');
  return { draft, pinned, changeDraft, pin, clear };
};
