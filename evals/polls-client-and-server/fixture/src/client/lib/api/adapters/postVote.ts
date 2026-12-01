import type { Poll } from '../../../../shared/poll';
import { request } from '../core/request';

const OK = 200;

export const postVote = async (id: string): Promise<Poll | null> => {
  const answer = await request(`/api/polls/${id}/votes`, { method: 'POST' });
  return answer.status === OK ? answer.body : null;
};
