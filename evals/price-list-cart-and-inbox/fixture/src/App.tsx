import { Cart } from './Cart/Cart';
import { Inbox } from './Inbox/Inbox';
import { OrderList } from './OrderList/OrderList';
import { PriceList } from './PriceList/PriceList';
import { RefreshButton } from './RefreshButton/RefreshButton';

export const App = () => (
  <main>
    <PriceList />
    <Cart currency="EUR" />
    <Inbox />
    <OrderList />
    <RefreshButton />
  </main>
);
