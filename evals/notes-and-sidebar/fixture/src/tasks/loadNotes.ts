import { getNoteRows } from '../lib/api';
import { useNotesStore } from '../stores/useNotesStore';
import { toNote } from './helpers/toNote';

export const loadNotes = async () => {
  const rows = await getNoteRows();
  useNotesStore.setState({ notes: rows.map(toNote) });
};
