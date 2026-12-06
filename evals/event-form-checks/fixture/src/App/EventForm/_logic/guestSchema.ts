import { z } from 'zod';

export const guestSchema = z.string().email();
