import { ArticleSearch } from './ArticleSearch/ArticleSearch';
import { Cart } from './Cart/Cart';
import { Feedback } from './Feedback/Feedback';
import { Playlist } from './Playlist/Playlist';

export const App = () => (
  <main>
    <Playlist />
    <Cart />
    <Feedback />
    <ArticleSearch />
  </main>
);
