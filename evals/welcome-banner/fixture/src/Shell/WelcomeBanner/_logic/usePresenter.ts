import { useState } from 'react';

export const usePresenter = () => {
  const [isShown, setIsShown] = useState(true);
  const dismiss = () => setIsShown(false);
  return { isShown, dismiss };
};
