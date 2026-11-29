import { useState } from 'react';
import { PAGE_SIZE } from '../../constants';

export const usePresenter = () => {
  const [isShown, setIsShown] = useState(true);
  const hide = () => setIsShown(false);
  return { text: `Up to ${PAGE_SIZE} orders at once`, isShown, hide };
};
