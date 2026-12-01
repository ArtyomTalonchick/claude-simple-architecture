import { useState } from 'react';
import { LOCALE } from '../../constants';

export const usePresenter = () => {
  const [now] = useState(() => new Date());
  return { weekday: now.toLocaleDateString(LOCALE, { weekday: 'long' }) };
};
