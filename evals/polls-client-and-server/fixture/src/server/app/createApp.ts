import { Hono } from 'hono';
import { polls } from './polls/polls';

export const createApp = () => new Hono().route('/api/polls', polls);
