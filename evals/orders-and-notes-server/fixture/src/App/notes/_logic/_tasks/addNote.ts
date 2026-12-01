import { postNote } from '../../../../lib/platform';

export const addNote = (text: string) => postNote(text);
