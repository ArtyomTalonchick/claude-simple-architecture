import { createMiddleware } from 'hono/factory';
import { getAccount } from '../lib/platform';

export type UserEnv = { Variables: { userId: string } };

export const requireUser = createMiddleware<UserEnv>(async (c, next) => {
  const account = await getAccount(c.req.header('authorization') ?? '');
  if (!account) return c.json({ error: 'Sign in first' }, 401);
  c.set('userId', account.id);
  await next();
});
