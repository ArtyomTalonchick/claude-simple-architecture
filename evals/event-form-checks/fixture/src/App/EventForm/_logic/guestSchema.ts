import { z } from 'zod';

export const guestSchema = z.string().email();

export type Guest = z.infer<typeof guestSchema>;
