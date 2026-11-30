import { notesStore } from '../../_stores/notesStore';

export const removeNote = (id: string) => notesStore.remove(id);
