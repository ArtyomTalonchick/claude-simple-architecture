import { useState } from 'react';

const FRUITS = [
  { id: 'apple', name: 'Apple' },
  { id: 'pear', name: 'Pear' },
  { id: 'plum', name: 'Plum' },
];

export const usePresenter = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const rows = FRUITS.map((fruit) => ({ ...fruit, isSelected: fruit.id === selectedId }));
  const selectedName = FRUITS.find((fruit) => fruit.id === selectedId)?.name;
  const select = (id: string) => setSelectedId(id);
  const clear = () => setSelectedId(null);
  return { rows, selectedName, select, clear };
};
