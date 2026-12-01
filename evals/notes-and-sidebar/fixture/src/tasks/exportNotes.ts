import { postNotesExport } from '../lib/api';
import { useNotesStore } from '../stores/useNotesStore';

export const exportNotes = async () => {
  const { notes } = useNotesStore.getState();
  await postNotesExport(notes);
};
