import type { Note } from '../../../types/note';
import { request } from '../core/request';

export const postNotesExport = async (notes: Note[]) => {
  await request('/api/exports', { method: 'POST', body: JSON.stringify(notes) });
};
