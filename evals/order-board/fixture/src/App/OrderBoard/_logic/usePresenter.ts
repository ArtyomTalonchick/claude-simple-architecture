import { PAGE_SIZE } from '../constants';
import type { OrderFilter } from '../types';
import { openOrder } from './openOrder';
import { useOrderFilter } from './useOrderFilter';

type OpenOptions = Parameters<typeof openOrder>[1];

const ORDERS = [
  { id: '1', title: 'Desk', isOpen: true },
  { id: '2', title: 'Lamp', isOpen: false },
  { id: '3', title: 'Chair', isOpen: true },
];

const INITIAL_FILTER: OrderFilter = { status: 'all' };

const OPEN_OPTIONS: OpenOptions = { inNewTab: true };

export const usePresenter = () => {
  const { filter, showAll, showOpen } = useOrderFilter(INITIAL_FILTER);
  const rows = ORDERS.filter((order) => filter.status === 'all' || order.isOpen).slice(0, PAGE_SIZE);
  const open = (id: string) => openOrder(id, OPEN_OPTIONS);
  return { rows, showAll, showOpen, open };
};
