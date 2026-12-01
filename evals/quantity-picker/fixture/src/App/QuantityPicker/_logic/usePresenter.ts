import { useState } from 'react';
import { MAX_QUANTITY } from '../constants';

export const usePresenter = () => {
  const [quantity, setQuantity] = useState(1);
  const add = () => setQuantity(Math.min(quantity + 1, MAX_QUANTITY));
  return { quantity, isMax: quantity === MAX_QUANTITY, add };
};
