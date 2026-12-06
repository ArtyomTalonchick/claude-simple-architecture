import type { Show } from '../../../types/show';
import { request } from '../core/request';

type ShowsFilter = { query?: string; genre?: string };

export const getShows = async ({ query = '', genre = '' }: ShowsFilter): Promise<Show[]> => {
  const params = new URLSearchParams({ query, genre });
  const answer = await request(`/api/shows?${params}`);
  if (answer.status !== 200) throw new Error(`The shows were not loaded: ${answer.status}`);
  return answer.body;
};
