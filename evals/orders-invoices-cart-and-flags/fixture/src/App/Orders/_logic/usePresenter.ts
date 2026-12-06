import { startTransition, useEffect } from 'react';
import { useOrdersStore } from '../_stores/useOrdersStore';
import { loadOrders } from './_tasks/loadOrders';

export const usePresenter = () => {
  const orders = useOrdersStore((state) => state.orders);
  useEffect(() => {
    loadOrders();
  }, []);
  const onRefresh = () => loadOrders({ present: async (change) => startTransition(change) });
  const rows = orders.map((order) => ({ id: order.id, text: `Order ${order.id}: ${order.total.toFixed(2)}` }));
  return { rows, onRefresh };
};
