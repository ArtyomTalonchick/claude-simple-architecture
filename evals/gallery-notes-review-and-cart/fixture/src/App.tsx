import { CartCount } from './CartCount/CartCount';
import { Gallery } from './Gallery/Gallery';
import { NoteList } from './NoteList/NoteList';
import { ReloadButton } from './ReloadButton/ReloadButton';
import { Review } from './Review/Review';

export const App = () => (
  <main>
    <Gallery size="large" />
    <NoteList />
    <Review author="Anna" stars={4} />
    <CartCount />
    <ReloadButton />
  </main>
);
