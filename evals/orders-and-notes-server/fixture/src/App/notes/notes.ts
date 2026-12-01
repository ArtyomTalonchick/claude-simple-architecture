import { Hono } from 'hono';
import { addNote } from './_logic/_tasks/addNote';
import { requireUser } from './_logic/_tasks/requireUser';

export const notes = new Hono().use(requireUser).post('/', async (c) => {
  const { text } = await c.req.json<{ text: string }>();
  return c.json(await addNote(text), 201);
});
