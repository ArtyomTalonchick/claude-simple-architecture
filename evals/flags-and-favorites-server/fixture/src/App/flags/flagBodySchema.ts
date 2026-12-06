import { z } from 'zod';

export const flagBodySchema = z.object({ value: z.string().min(1) });
