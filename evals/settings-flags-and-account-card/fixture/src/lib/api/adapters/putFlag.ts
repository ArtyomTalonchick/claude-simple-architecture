import type { Flag } from '../../../types/flag';
import { request } from '../core/request';

export const putFlag = async (id: string, value: string): Promise<Flag> => {
  const answer = await request(`/api/flags/${id}`, { method: 'PUT', body: { value } });
  if (answer.status !== 200) throw new Error(`The flag was not saved: ${answer.status}`);
  return answer.body;
};
