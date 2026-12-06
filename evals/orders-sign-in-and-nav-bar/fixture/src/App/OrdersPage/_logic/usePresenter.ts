import { useOrdersStore } from '../../_stores/useOrdersStore';

export const usePresenter = () => {
  const orders = useOrdersStore((state) => state.orders);
  const rows = orders.map((order) => ({
    id: order.id,
    text: `${order.title}: ${(order.totalCents / 100).toFixed(2)}`,
  }));
  return { rows };
};
