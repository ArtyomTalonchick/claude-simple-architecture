import { useState } from 'react';
import type { FilterGroup, TicketFilter } from '../types';

export const useTicketFilter = (initial: TicketFilter) => {
  const [filter, setFilter] = useState<TicketFilter>(initial);
  const showGroup = (group: FilterGroup) => setFilter({ ...filter, group });
  const setText = (text: string) => setFilter({ ...filter, text });
  return { filter, showGroup, setText };
};
