import { request } from '../core/request';

type TicketInput = { title: string; text: string };

export const postTicket = async (ticket: TicketInput): Promise<{ id: string }> =>
  (await request(`${process.env.DESK_URL}/tickets`, { method: 'POST', body: JSON.stringify(ticket) })).body;
