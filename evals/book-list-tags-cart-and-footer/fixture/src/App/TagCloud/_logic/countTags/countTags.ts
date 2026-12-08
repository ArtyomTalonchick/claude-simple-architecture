import { splitTags } from './splitTags';

export const countTags = (labels: string[]) => {
  const counts = new Map<string, number>();
  for (const tag of labels.flatMap(splitTags)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts].map(([name, count]) => ({ name, count }));
};
