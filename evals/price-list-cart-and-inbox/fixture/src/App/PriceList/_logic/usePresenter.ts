import { useState } from 'react';

const ITEMS = [
  { name: 'Tea', cents: 450 },
  { name: 'Coffee', cents: 390 },
  { name: 'Cocoa', cents: 520 },
];

export const usePresenter = () => {
  const [isSorted, setIsSorted] = useState(false);
  const toggleSort = () => setIsSorted((value) => !value);
  const items = isSorted ? [...ITEMS].sort((a, b) => a.cents - b.cents) : ITEMS;
  return { items, toggleSort };
};
