export const highlightMatch = (text: string, needle: string) => {
  const start = needle ? text.toLowerCase().indexOf(needle) : -1;
  if (start < 0) return { before: text, match: '', after: '' };
  const end = start + needle.length;
  return { before: text.slice(0, start), match: text.slice(start, end), after: text.slice(end) };
};
