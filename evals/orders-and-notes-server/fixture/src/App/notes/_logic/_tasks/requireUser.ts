import type { MiddlewareHandler } from 'hono';
import { getAccount } from '../../../../lib/platform';

export const requireUser: MiddlewareHandler = async (c, next) => {
  const account = await getAccount(c.req.header('authorization') ?? '');
  if (!account) return c.json({ error: 'Sign in first' }, 401);
  await next();
};
