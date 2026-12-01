import { serve } from '@hono/node-server';
import { createApp } from './app/createApp';

serve({ fetch: createApp().fetch, port: 3000 });
