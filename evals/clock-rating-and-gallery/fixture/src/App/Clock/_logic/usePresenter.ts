import { useEffect, useState } from 'react';
import { formatTime } from '../formatTime';

export const usePresenter = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return { time: formatTime(now) };
};
