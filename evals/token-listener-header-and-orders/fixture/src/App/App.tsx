import { Header } from './Header/Header';
import { Orders } from './Orders/Orders';
import { TokenListener } from './TokenListener/TokenListener';

export const App = () => (
  <main>
    <TokenListener />
    <Header />
    <Orders />
  </main>
);
