import { normalizeTag } from './normalizeTag';

export const matchTags = (itemTags: string[], selected: string[]) => {
  const own = itemTags.map(normalizeTag);
  return selected.every((tag) => own.includes(normalizeTag(tag)));
};
