import { Hono } from 'hono';
import { requireUser, type UserEnv } from '../../tasks/requireUser';
import { addFavorite } from './_logic/_tasks/addFavorite';
import { hasFavorite } from './_logic/_tasks/hasFavorite';
import { listFavorites } from './_logic/_tasks/listFavorites';
import { removeFavorite } from './_logic/_tasks/removeFavorite';

export const favorites = new Hono<UserEnv>()
  .use(requireUser)
  .get('/', async (c) => c.json(await listFavorites(c.get('userId'))))
  .post('/:showId/toggle', async (c) => {
    const userId = c.get('userId');
    const showId = c.req.param('showId');
    if (await hasFavorite(userId, showId)) await removeFavorite(userId, showId);
    else await addFavorite(userId, showId);
    return c.body(null, 204);
  });
