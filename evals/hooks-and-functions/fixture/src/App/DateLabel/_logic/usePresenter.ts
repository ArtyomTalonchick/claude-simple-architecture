import { useState } from 'react';
import { useFormatDate } from './useFormatDate';

export const usePresenter = () => {
  const [date, setDate] = useState(() => new Date());
  const refresh = () => setDate(new Date());
  return { label: useFormatDate(date), refresh };
};
