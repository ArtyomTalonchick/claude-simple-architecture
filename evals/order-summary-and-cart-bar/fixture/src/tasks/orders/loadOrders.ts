import { useOrdersStore } from '../../stores/useOrdersStore';
import type { Order } from '../../types/order';

export const loadOrders = async () => {
  const response = await fetch('/api/orders');
  const orders: Order[] = await response.json();
  useOrdersStore.setState({ orders });
};
