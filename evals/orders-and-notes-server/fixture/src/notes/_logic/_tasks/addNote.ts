export const addNote = async (text: string): Promise<{ id: string; text: string }> => {
  const response = await fetch(`${process.env.NOTES_URL}/notes`, { method: 'POST', body: JSON.stringify({ text }) });
  return response.json();
};
