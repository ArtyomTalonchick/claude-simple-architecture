import { BookList } from './BookList/BookList';
import { CartSummary } from './CartSummary/CartSummary';
import { Footer } from './Footer';
import { TagCloud } from './TagCloud/TagCloud';

export const App = () => (
  <main>
    <BookList />
    <TagCloud />
    <CartSummary />
    <Footer />
  </main>
);
