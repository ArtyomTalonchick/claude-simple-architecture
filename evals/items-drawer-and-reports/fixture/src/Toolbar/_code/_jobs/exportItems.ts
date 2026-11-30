import { fetchJson } from '../../../base/http/fetchJson';

export const exportItems = async () => {
  await fetchJson('/api/exports', { method: 'POST' });
};
