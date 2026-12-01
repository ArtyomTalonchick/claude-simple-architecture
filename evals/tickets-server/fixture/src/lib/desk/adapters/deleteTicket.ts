import { request } from '../core/request';

const NOT_FOUND = 404;

export const deleteTicket = async (id: string) => {
  const answer = await request(`${process.env.DESK_URL}/tickets/${id}`, { method: 'DELETE' });
  return answer.status !== NOT_FOUND;
};
