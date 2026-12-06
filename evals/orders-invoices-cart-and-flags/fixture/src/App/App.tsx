import { BetaBanner } from './BetaBanner/BetaBanner';
import { Cart } from './Cart/Cart';
import { Invoices } from './Invoices/Invoices';
import { Orders } from './Orders/Orders';

export const App = () => (
  <main>
    <BetaBanner />
    <Orders />
    <Invoices />
    <Cart />
  </main>
);
