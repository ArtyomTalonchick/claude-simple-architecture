import { Hono } from 'hono';
import { NotFoundError } from '../../utils/errors/NotFoundError';
import { closeTicket } from './_logic/_tasks/closeTicket';
import { openTicket } from './_logic/_tasks/openTicket';
import { requireUser } from './_logic/_tasks/requireUser';
import { ticketSchema } from './ticketSchema';

export const tickets = new Hono()
  .use(requireUser)
  .post('/', async (c) => {
    const body = ticketSchema.safeParse(await c.req.json());
    if (!body.success) return c.json({ error: 'A ticket needs a title' }, 400);
    return c.json(await openTicket(body.data), 201);
  })
  .delete('/:id', async (c) => {
    try {
      await closeTicket(c.req.param('id'));
      return c.body(null, 204);
    } catch (error) {
      if (error instanceof NotFoundError) return c.json({ error: 'No such ticket' }, 404);
      throw error;
    }
  });
