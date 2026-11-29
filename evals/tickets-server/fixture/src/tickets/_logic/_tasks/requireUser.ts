import type { MiddlewareHandler } from 'hono';

export const requireUser: MiddlewareHandler = async (c, next) => {
  const response = await fetch(`${process.env.ACCOUNTS_URL}/me`, {
    headers: { authorization: c.req.header('authorization') ?? '' },
  });
  if (!response.ok) return c.json({ error: 'Sign in first' }, 401);
  await next();
};
