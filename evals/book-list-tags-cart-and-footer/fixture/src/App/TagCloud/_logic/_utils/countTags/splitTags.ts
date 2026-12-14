export const splitTags = (label: string) =>
  label
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
