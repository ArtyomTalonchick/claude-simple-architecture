import { request } from '../core/request';

type NoteRowAnswer = { id: number; body: string };

export const getNoteRows = async (): Promise<NoteRowAnswer[]> => (await request('/api/notes')).body;
