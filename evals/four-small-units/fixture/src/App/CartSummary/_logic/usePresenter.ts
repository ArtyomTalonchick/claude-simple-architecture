import { useState } from 'react';
import { TAX_RATE } from '../constants';

export const usePresenter = () => {
  const [subtotal, setSubtotal] = useState(100);
  const addItem = () => setSubtotal(subtotal + 10);
  return { subtotal, tax: subtotal * TAX_RATE, addItem };
};
