import { Hono } from 'hono';
import { requireUser, type UserEnv } from '../../tasks/requireUser';
import { addNote } from './_logic/_tasks/addNote';
import { noteBodySchema } from './_logic/noteBodySchema';

export const notes = new Hono<UserEnv>().use(requireUser).post('/', async (c) => {
  const body = noteBodySchema.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: 'A note needs a text' }, 400);
  await addNote(c.get('userId'), body.data.text);
  return c.body(null, 201);
});
