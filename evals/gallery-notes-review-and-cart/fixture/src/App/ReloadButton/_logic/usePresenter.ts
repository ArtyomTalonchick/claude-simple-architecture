import { useState } from 'react';
import { loadCart } from '../../../tasks/loadCart';

export const usePresenter = () => {
  const [isLoading, setIsLoading] = useState(false);
  const onClick = async () => {
    setIsLoading(true);
    try {
      await loadCart();
    } finally {
      setIsLoading(false);
    }
  };
  return { isLoading, onClick };
};
