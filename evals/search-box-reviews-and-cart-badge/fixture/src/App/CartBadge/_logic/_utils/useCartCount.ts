import { useState } from 'react';

export const useCartCount = () => {
  const [count, setCount] = useState(0);
  const add = () => setCount((value) => value + 1);
  return { count, add };
};
