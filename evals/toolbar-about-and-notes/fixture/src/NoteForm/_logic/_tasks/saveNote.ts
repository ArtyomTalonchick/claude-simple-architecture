export const saveNote = async (text: string) => {
  const shorten = (value: string) => value.trim().slice(0, 200);
  await fetch('/api/notes', { method: 'POST', body: JSON.stringify({ text: shorten(text) }) });
};
