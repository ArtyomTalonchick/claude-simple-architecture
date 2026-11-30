import { Hono } from 'hono';
import { addNote } from './_logic/_tasks/addNote';
import { removeNote } from './_logic/_tasks/removeNote';

export const notes = new Hono()
  .post('/', async (c) => {
    const { text } = await c.req.json<{ text: string }>();
    return c.json(addNote(text), 201);
  })
  .delete('/:id', (c) => {
    removeNote(c.req.param('id'));
    return c.body(null, 204);
  });
