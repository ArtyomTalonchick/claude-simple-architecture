import { request } from '../core/request';

type RawList = { id: string; name: string };

export const postList = async (name: string) => {
  const answer = await request('/api/lists', 'POST', { name });
  if (answer.status !== 201) throw new Error(`The list was not created: ${answer.status}`);
  return answer.body as RawList;
};
