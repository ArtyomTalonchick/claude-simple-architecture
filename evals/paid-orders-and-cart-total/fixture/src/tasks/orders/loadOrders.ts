import { getOrders } from '../../lib/api';
import { useOrdersStore } from '../../stores/useOrdersStore';

export const loadOrders = async () => {
  const orders = await getOrders();
  useOrdersStore.setState({ orders });
};
