import { Hono } from 'hono';
import { signInSchema } from '../../../shared/signInSchema';
import { signIn } from './_logic/_tasks/signIn';

export const sessions = new Hono().post('/', async (c) => {
  const body = signInSchema.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: 'An email and a password are required' }, 400);
  const token = await signIn(body.data);
  return token ? c.json({ token }, 201) : c.json({ error: 'Wrong email or password' }, 401);
});
