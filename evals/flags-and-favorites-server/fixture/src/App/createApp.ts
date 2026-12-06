import { Hono } from 'hono';
import { favorites } from './favorites/favorites';
import { flags } from './flags/flags';
import { notes } from './notes/notes';

export const createApp = () =>
  new Hono().route('/flags', flags).route('/favorites', favorites).route('/notes', notes);
