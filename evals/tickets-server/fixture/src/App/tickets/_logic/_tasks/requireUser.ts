import type { MiddlewareHandler } from 'hono';
import { getAgent } from '../../../../lib/desk';

export const requireUser: MiddlewareHandler = async (c, next) => {
  const agent = await getAgent(c.req.header('authorization') ?? '');
  if (!agent) return c.json({ error: 'Sign in first' }, 401);
  await next();
};
