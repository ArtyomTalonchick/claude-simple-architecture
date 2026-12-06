import { z } from 'zod';

export const noteBodySchema = z.object({ text: z.string().min(1).max(500) });
