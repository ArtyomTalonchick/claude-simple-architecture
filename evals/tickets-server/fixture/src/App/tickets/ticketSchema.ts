import { z } from 'zod';

export const ticketSchema = z.object({ title: z.string().min(1), text: z.string() });

export type TicketBody = z.infer<typeof ticketSchema>;
