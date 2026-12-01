import { useState } from 'react';
import type { SortKey } from '../types';

const NAMES = ['Plum', 'Apple', 'Fig'];

export const usePresenter = () => {
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const names = [...NAMES].sort((a, b) => (sortKey === 'name' ? a.localeCompare(b) : a.length - b.length));
  const sortByName = () => setSortKey('name');
  const sortByLength = () => setSortKey('length');
  return { names, sortByName, sortByLength };
};
