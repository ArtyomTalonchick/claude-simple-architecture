import { Hono } from 'hono';
import { favorites } from './favorites/favorites';
import { flags } from './flags/flags';

export const createApp = () => new Hono().route('/flags', flags).route('/favorites', favorites);
