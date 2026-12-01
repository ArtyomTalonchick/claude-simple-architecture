import { notesStore, type Note } from '../../_stores/notesStore';

export const addNote = (text: string): Note => {
  const note = { id: `note-${notesStore.count() + 1}`, text };
  notesStore.add(note);
  return note;
};
