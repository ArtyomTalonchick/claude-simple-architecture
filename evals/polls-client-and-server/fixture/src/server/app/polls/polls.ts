import { Hono } from 'hono';
import { addVote } from './_logic/_tasks/addVote';
import { listPolls } from './_logic/_tasks/listPolls';

export const polls = new Hono()
  .get('/', async (c) => c.json(await listPolls()))
  .post('/:id/votes', async (c) => {
    const poll = await addVote(c.req.param('id'));
    return poll ? c.json(poll) : c.json({ error: 'The poll takes no votes' }, 409);
  });
