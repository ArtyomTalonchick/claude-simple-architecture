import { z } from 'zod';

export const eventSchema = z.object({ title: z.string().min(1), seats: z.number().int().min(1) });

export type EventInput = z.infer<typeof eventSchema>;
