import { useState, type ChangeEvent } from 'react';
import { orderTotal, roundPrice } from './_utils/orderTotal';

const TAX_RATE = 0.2;

export const usePresenter = () => {
  const [quantity, setQuantity] = useState(1);
  const changeQuantity = (event: ChangeEvent<HTMLInputElement>) => setQuantity(Number(event.target.value));
  const total = orderTotal(quantity);
  return { quantity, total, tax: roundPrice(total * TAX_RATE), changeQuantity };
};
