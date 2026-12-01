import { useEffect, useState } from 'react';

export const useCountdown = (from: number) => {
  const [left, setLeft] = useState(from);
  useEffect(() => {
    const timer = setInterval(() => setLeft((value) => Math.max(value - 1, 0)), 1000);
    return () => clearInterval(timer);
  }, []);
  return left;
};
