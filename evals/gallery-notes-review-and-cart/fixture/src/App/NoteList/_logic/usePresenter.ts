import { useState } from 'react';
import type { NoteRowProps } from '../NoteRow/_logic/usePresenter';

const NOTES: NoteRowProps['note'][] = [
  { id: '1', text: 'Buy tea', isPinned: true },
  { id: '2', text: 'Call the bank', isPinned: false },
  { id: '3', text: 'Water the plants', isPinned: true },
];

export const usePresenter = () => {
  const [isPinnedOnly, setIsPinnedOnly] = useState(false);
  const togglePinned = () => setIsPinnedOnly((value) => !value);
  const notes = isPinnedOnly ? NOTES.filter((note) => note.isPinned) : NOTES;
  return { notes, togglePinned };
};
