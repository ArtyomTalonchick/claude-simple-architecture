import { postNote } from '../../../../lib/platform';

export const addNote = (userId: string, text: string) => postNote(userId, text);
