import { usePresenter } from './_logic/usePresenter';
import { OrderRow } from './OrderRow/OrderRow';

export const OrderList = () => {
  const { orders } = usePresenter();
  return (
    <ul>
      {orders.map((order) => (
        <OrderRow key={order.id} order={order} />
      ))}
    </ul>
  );
};
