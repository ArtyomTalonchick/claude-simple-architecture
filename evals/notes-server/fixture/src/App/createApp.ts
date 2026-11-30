import { Hono } from 'hono';
import { notes } from './notes/notes';

export const createApp = () => new Hono().route('/notes', notes);
