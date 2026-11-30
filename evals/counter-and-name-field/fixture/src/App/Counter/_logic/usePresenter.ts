import { useState } from 'react';

export const usePresenter = () => {
  const [count, setCount] = useState(0);
  const onIncrement = () => setCount((current) => current + 1);
  const onReset = () => setCount(0);
  return { label: `Clicked ${count} times`, onIncrement, onReset };
};
