export type Note = { id: string; text: string };

let notes: Note[] = [];

export const notesStore = {
  count: () => notes.length,
  add: (note: Note) => {
    notes = [...notes, note];
  },
  remove: (id: string) => {
    notes = notes.filter((note) => note.id !== id);
  },
};
