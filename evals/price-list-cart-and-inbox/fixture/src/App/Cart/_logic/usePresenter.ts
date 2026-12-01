import { useState } from 'react';

export type CartProps = { currency: 'EUR' | 'USD' };

const LINES = [
  { id: '1', name: 'Tea', cents: 450 },
  { id: '2', name: 'Cocoa', cents: 520 },
];

export const usePresenter = ({ currency }: CartProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const toggle = () => setIsOpen((value) => !value);
  return { lines: LINES, currency, isOpen, toggle };
};
