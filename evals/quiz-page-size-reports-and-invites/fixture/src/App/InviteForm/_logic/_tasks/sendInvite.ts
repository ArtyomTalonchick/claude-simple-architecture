import { postInvite } from '../../../../lib/api';

const MAX_NOTE_LENGTH = 280;

const normalizeEmail = (email: string) => email.trim().toLowerCase();

const shortenNote = (note: string) => {
  const trimmed = note.trim();
  if (trimmed.length <= MAX_NOTE_LENGTH) {
    return trimmed;
  }
  return `${trimmed.slice(0, MAX_NOTE_LENGTH - 1)}…`;
};

const buildSubject = (email: string) => {
  const name = email.split('@')[0];
  return `An invitation for ${name}`;
};

const buildRequestParams = (email: string, note: string) => {
  const address = normalizeEmail(email);
  return {
    email: address,
    subject: buildSubject(address),
    note: shortenNote(note),
  };
};

export const sendInvite = async (email: string, note: string) => {
  await postInvite(buildRequestParams(email, note));
};
