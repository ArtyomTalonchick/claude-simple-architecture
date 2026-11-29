import type { Note } from '../../types/note';

export type NoteRow = { id: number; body: string };

export const toNote = (row: NoteRow): Note => ({ id: String(row.id), text: row.body });
