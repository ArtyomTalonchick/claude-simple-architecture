export const sortByPrice = <T extends { cents: number }>(items: T[]) => [...items].sort((a, b) => a.cents - b.cents);
