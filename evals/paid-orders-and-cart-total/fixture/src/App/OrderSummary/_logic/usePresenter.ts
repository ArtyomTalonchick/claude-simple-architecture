import { useState } from 'react';
import { isPaidOrder } from '../../../tasks/orders/isPaidOrder';
import { useOrdersStore } from '../../../stores/useOrdersStore';
import { loadOrders } from '../../../tasks/orders/loadOrders';

export const usePresenter = () => {
  const orders = useOrdersStore((state) => state.orders);
  const [isLoading, setIsLoading] = useState(false);
  const onRefresh = async () => {
    setIsLoading(true);
    try {
      await loadOrders();
    } finally {
      setIsLoading(false);
    }
  };
  const paidCount = orders.filter(isPaidOrder).length;
  return { text: `${paidCount} of ${orders.length} orders are paid`, isLoading, onRefresh };
};
