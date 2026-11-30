import { CartBadge } from './CartBadge/CartBadge';
import { CheckoutBar } from './CheckoutBar/CheckoutBar';
import { OrderList } from './OrderList/OrderList';
import { OrderSummary } from './OrderSummary/OrderSummary';

export const App = () => (
  <main>
    <CartBadge />
    <OrderSummary />
    <OrderList />
    <CheckoutBar />
  </main>
);
