export const formatPercent = (value: number) => `${Math.round(value * 100)}%`;

export const sortByDate = <T extends { date: string }>(items: T[]) =>
  [...items].sort((a, b) => a.date.localeCompare(b.date));
