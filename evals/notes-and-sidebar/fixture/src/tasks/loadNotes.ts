import { useNotesStore } from '../stores/useNotesStore';
import { toNote, type NoteRow } from './helpers/toNote';

export const loadNotes = async () => {
  const response = await fetch('/api/notes');
  const rows: NoteRow[] = await response.json();
  useNotesStore.setState({ notes: rows.map(toNote) });
};
