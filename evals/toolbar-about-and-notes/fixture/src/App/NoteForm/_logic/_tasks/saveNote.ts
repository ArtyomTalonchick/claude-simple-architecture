import { postNote } from '../../../../lib/api';

export const saveNote = async (text: string) => {
  const shorten = (value: string) => value.trim().slice(0, 200);
  await postNote(shorten(text));
};
