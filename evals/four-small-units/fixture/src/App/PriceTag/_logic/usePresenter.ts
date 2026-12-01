import { useState } from 'react';

export const usePresenter = () => {
  const [price, setPrice] = useState(12.5);
  const raise = () => setPrice(price * 1.1);
  return { price, raise };
};
