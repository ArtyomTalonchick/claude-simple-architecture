import type { TicketBody } from '../../ticketSchema';

export const openTicket = async (body: TicketBody): Promise<{ id: string }> => {
  const response = await fetch(`${process.env.DESK_URL}/tickets`, { method: 'POST', body: JSON.stringify(body) });
  return response.json();
};
