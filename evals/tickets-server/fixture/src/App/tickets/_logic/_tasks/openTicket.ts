import { postTicket } from '../../../../lib/desk';
import type { TicketBody } from '../../ticketSchema';

export const openTicket = (body: TicketBody) => postTicket(body);
