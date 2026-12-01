import { request } from '../core/request';

export const putPlayerIndex = async (index: number) => {
  await request('/api/player', { method: 'PUT', body: JSON.stringify({ index }) });
};
