import { useEffect } from 'react';
import { useOrdersStore } from '../../../stores/useOrdersStore';
import { loadOrders } from '../../../tasks/loadOrders';

export const usePresenter = () => {
  const orders = useOrdersStore((state) => state.orders);
  useEffect(() => {
    loadOrders();
  }, []);
  return { orders };
};
