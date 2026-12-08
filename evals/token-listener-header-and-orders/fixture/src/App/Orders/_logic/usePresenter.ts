import { useEffect, useState } from 'react';
import type { Order } from '../../../types/order';
import { loadOrders } from './_tasks/loadOrders';

export const usePresenter = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => {
    loadOrders().then(setOrders);
  }, []);
  return { rows: orders.map((order) => ({ id: order.id, title: `Order ${order.number}` })) };
};
