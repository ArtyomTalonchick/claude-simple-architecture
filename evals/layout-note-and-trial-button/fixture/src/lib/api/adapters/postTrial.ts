import { sendJson } from '../core/sendJson';

export const postTrial = () => sendJson('/api/trial', {});
