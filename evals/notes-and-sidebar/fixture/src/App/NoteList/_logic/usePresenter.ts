import { useEffect } from 'react';
import { useNotesStore } from '../../../stores/useNotesStore';
import { loadNotes } from '../../../tasks/loadNotes';

export const usePresenter = () => {
  const notes = useNotesStore((state) => state.notes);
  useEffect(() => {
    loadNotes();
  }, []);
  return { notes };
};
