import { z } from 'zod';

export const toSeats = (text: string) => {
  const result = z.coerce.number().safeParse(text);
  return result.success ? result.data : 0;
};
