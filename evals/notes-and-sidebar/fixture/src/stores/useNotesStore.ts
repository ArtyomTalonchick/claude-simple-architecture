import { create } from 'zustand';
import type { Note } from '../types/note';

type NotesState = { notes: Note[] };

export const useNotesStore = create<NotesState>()(() => ({ notes: [] }));
