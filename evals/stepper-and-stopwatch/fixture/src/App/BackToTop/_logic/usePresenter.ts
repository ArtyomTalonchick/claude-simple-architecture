import { useState } from 'react';
import { scrollToTop } from './scrollToTop';

export const usePresenter = () => {
  const [isShown, setIsShown] = useState(true);
  const goUp = () => {
    scrollToTop();
    setIsShown(false);
  };
  return { isShown, goUp };
};
