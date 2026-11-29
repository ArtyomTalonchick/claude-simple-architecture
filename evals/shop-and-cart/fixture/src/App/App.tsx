import { CartPanel } from './CartPanel/CartPanel';
import { ProductList } from './ProductList/ProductList';
import { QuickBuy } from './QuickBuy/QuickBuy';

export const App = () => (
  <main>
    <QuickBuy />
    <ProductList />
    <CartPanel />
  </main>
);
