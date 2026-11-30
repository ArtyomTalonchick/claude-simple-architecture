import type { ChangeEvent } from 'react';
import type { TicketFilter } from '../types';
import { useTicketFilter } from './useTicketFilter';

const TICKETS = [
  { id: '1', title: 'Printer is offline', isOpen: true },
  { id: '2', title: 'New badge', isOpen: false },
  { id: '3', title: 'Password reset', isOpen: true },
];

const INITIAL_FILTER: TicketFilter = { group: 'all', text: '' };

export const usePresenter = () => {
  const { filter, showGroup, setText } = useTicketFilter(INITIAL_FILTER);
  const query = filter.text.toLowerCase();
  const rows = TICKETS.filter(
    (ticket) => (filter.group === 'all' || ticket.isOpen) && ticket.title.toLowerCase().includes(query),
  );
  const changeText = (event: ChangeEvent<HTMLInputElement>) => setText(event.target.value);
  return { text: filter.text, rows, showGroup, changeText };
};
