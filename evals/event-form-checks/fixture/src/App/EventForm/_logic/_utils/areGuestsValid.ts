import { z } from 'zod';
import { guestSchema } from '../guestSchema';

export const areGuestsValid = (text: string) => {
  const guests = text.split(',').map((guest) => guest.trim()).filter(Boolean);
  return z.array(guestSchema).safeParse(guests).success;
};
