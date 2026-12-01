import { Hono } from 'hono';
import { sessions } from './sessions/sessions';

export const createApp = () => new Hono().route('/api/sessions', sessions);
