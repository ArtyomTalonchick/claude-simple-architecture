import { Hono } from 'hono';
import { notes } from './notes/notes';
import { orders } from './orders/orders';

export const createApp = () => new Hono().route('/orders', orders).route('/notes', notes);
