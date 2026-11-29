import { serve } from '@hono/node-server';
import { createApp } from './createApp';

serve({ fetch: createApp().fetch, port: 3000 });
