import { notesStore } from '../../_stores/notesStore';
import type { Note } from '../../types';

export const addNote = (text: string): Note => {
  const note = { id: `note-${notesStore.count() + 1}`, text };
  notesStore.add(note);
  return note;
};
