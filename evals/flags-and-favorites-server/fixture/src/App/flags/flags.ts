import { Hono } from 'hono';
import { requireUser, type UserEnv } from '../../tasks/requireUser';
import { resetFlag } from './_logic/_tasks/resetFlag';
import { setFlag } from './_logic/_tasks/setFlag';
import { withValid } from './_logic/_tasks/withValid';
import { flagBodySchema } from './flagBodySchema';

export const flags = new Hono<UserEnv>()
  .use(requireUser)
  .put('/:name', withValid('json', flagBodySchema), async (c) => {
    await setFlag(c.get('userId'), c.req.param('name'), c.req.valid('json').value);
    return c.body(null, 204);
  })
  .delete('/:name', async (c) => {
    await resetFlag(c.get('userId'), c.req.param('name'));
    return c.body(null, 204);
  })
  .get('/:name/set', async (c) => {
    const value = c.req.query('value');
    if (value === undefined) await resetFlag(c.get('userId'), c.req.param('name'));
    else await setFlag(c.get('userId'), c.req.param('name'), value);
    return c.body(null, 204);
  });
