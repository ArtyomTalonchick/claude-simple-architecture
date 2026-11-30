import { DraftList } from './DraftList/DraftList';
import { PriceTag } from './PriceTag/PriceTag';
import { SearchBox } from './SearchBox/SearchBox';

export const App = () => (
  <main>
    <SearchBox />
    <PriceTag amount={12.5} />
    <DraftList />
  </main>
);
