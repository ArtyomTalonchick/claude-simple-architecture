import { useState } from 'react';
import { showToast } from '../../../ui-kit/toasts/showToast';

export const usePresenter = () => {
  const [count, setCount] = useState(1);
  const greet = () => {
    showToast(`Hello number ${count}`);
    setCount(count + 1);
  };
  return { greet };
};
