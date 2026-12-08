import { useEffect, useState } from 'react';
import { watchVisibility } from '../core/watchVisibility';

export const usePageVisible = () => {
  const [visible, setVisible] = useState(true);
  useEffect(() => watchVisibility(setVisible), []);
  return visible;
};
