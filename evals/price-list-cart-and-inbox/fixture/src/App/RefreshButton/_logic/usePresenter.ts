import { useState } from 'react';
import { loadOrders } from '../../../tasks/loadOrders';

export const usePresenter = () => {
  const [isLoading, setIsLoading] = useState(false);
  const onClick = async () => {
    setIsLoading(true);
    try {
      await loadOrders();
    } finally {
      setIsLoading(false);
    }
  };
  return { isLoading, onClick };
};
