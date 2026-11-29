import { useNotesStore } from '../stores/useNotesStore';

export const exportNotes = async () => {
  const { notes } = useNotesStore.getState();
  await fetch('/api/exports', { method: 'POST', body: JSON.stringify(notes) });
};
