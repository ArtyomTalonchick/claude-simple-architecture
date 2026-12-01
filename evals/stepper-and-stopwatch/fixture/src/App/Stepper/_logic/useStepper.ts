import { useState } from 'react';

const MAX_COUNT = 10;

export const useStepper = () => {
  const [count, setCount] = useState(0);
  const increase = () => setCount(Math.min(count + 1, MAX_COUNT));
  const decrease = () => setCount(Math.max(count - 1, 0));
  return { count, increase, decrease };
};
