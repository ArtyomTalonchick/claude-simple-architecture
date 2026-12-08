import { CartBadge } from './CartBadge/CartBadge';
import { ReviewList } from './ReviewList/ReviewList';
import { SearchBox } from './SearchBox/SearchBox';

export const App = () => (
  <main>
    <CartBadge />
    <SearchBox />
    <ReviewList />
  </main>
);
