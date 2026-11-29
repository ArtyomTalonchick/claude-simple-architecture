import { useState, type ChangeEvent } from 'react';
import { orderTotal } from './orderTotal';

export const usePresenter = () => {
  const [quantity, setQuantity] = useState(1);
  const changeQuantity = (event: ChangeEvent<HTMLInputElement>) => setQuantity(Number(event.target.value));
  return { quantity, total: orderTotal(quantity), changeQuantity };
};
