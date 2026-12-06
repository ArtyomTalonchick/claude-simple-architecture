import type { Flag } from '../../../types/flag';
import { request } from '../core/request';

export const getFlags = async (): Promise<Flag[]> => {
  const answer = await request('/api/flags');
  if (answer.status !== 200) throw new Error(`The flags were not loaded: ${answer.status}`);
  return answer.body;
};
