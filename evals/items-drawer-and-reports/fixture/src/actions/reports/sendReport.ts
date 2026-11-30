import { fetchJson } from '../../base/http/fetchJson';

export const sendReport = async () => {
  await fetchJson('/api/reports', { method: 'POST' });
};
