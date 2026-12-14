import { useState } from 'react';
import type { NoteFilter } from '../../../types/noteFilter';
import { filterLabel } from './_utils/filterLabel';

const FILTERS: NoteFilter[] = ['all', 'pinned'];

export const usePresenter = () => {
  const [filter, setFilter] = useState<NoteFilter>('all');
  const options = FILTERS.map((value) => ({ value, label: filterLabel(value), isActive: value === filter }));
  return { options, select: setFilter };
};
