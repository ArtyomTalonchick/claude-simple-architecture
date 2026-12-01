import { Hono } from 'hono';
import { tickets } from './tickets/tickets';

export const createApp = () => new Hono().route('/tickets', tickets);
