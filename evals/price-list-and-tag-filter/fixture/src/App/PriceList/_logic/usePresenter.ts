import { useMemo } from 'react';
import { formatPrice } from './formatPrice';
import { sortByPrice } from './sortByPrice';

const ITEMS = [
  { name: 'Tea', cents: 450 },
  { name: 'Bread', cents: 299 },
  { name: 'Cheese', cents: 1250 },
];

export const usePresenter = () => {
  const rows = useMemo(() => sortByPrice(ITEMS).map((item) => ({ name: item.name, price: formatPrice(item.cents) })), []);
  return { rows };
};
