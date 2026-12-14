import { useEffect } from 'react';
import { isPaidOrder } from '../../../tasks/orders/isPaidOrder';
import { useOrdersStore } from '../../../stores/useOrdersStore';
import { loadOrders } from '../../../tasks/orders/loadOrders';
import { formatMoney } from '../../../utils/money/formatMoney';

export const usePresenter = () => {
  const orders = useOrdersStore((state) => state.orders);
  useEffect(() => {
    loadOrders();
  }, []);
  const rows = orders.map((order) => ({
    id: order.id,
    text: `${order.title}: ${formatMoney(order.totalCents)}`,
    status: isPaidOrder(order) ? 'paid' : 'waiting for payment',
  }));
  return { rows };
};
