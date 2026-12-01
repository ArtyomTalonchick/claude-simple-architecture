import { useState } from 'react';
import type { OrderFilter } from '../types';

export const useOrderFilter = (initial: OrderFilter) => {
  const [filter, setFilter] = useState<OrderFilter>(initial);
  const showAll = () => setFilter({ status: 'all' });
  const showOpen = () => setFilter({ status: 'open' });
  return { filter, showAll, showOpen };
};
