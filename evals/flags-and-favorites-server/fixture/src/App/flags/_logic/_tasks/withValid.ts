import { validator } from 'hono/validator';
import type { ZodType } from 'zod';

export const withValid = <T>(target: 'json' | 'query' | 'param', schema: ZodType<T>) =>
  validator(target, (value, c) => {
    const result = schema.safeParse(value);
    if (!result.success) return c.json({ error: result.error.issues[0]?.message ?? 'Bad request' }, 400);
    return result.data;
  });
