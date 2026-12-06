import { request } from '../core/request';

type RawItem = { id: string; title: string };

export const getListItems = async (listId: string) => {
  const answer = await request(`/api/lists/${listId}/items`);
  if (answer.status !== 200) throw new Error(`The list was not loaded: ${answer.status}`);
  return (answer.body as RawItem[]).map((item) => item.title);
};
