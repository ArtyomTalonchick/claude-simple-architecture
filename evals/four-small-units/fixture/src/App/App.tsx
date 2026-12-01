import { CartSummary } from './CartSummary/CartSummary';
import { OrderForm } from './OrderForm/OrderForm';
import { PriceTag } from './PriceTag/PriceTag';
import { ProfileCard } from './ProfileCard/ProfileCard';

export const App = () => (
  <main>
    <OrderForm />
    <ProfileCard />
    <CartSummary />
    <PriceTag />
  </main>
);
