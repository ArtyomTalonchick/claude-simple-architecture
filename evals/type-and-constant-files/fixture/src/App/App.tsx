import { ItemOpener } from './ItemOpener/ItemOpener';
import { RowList } from './RowList/RowList';
import { SortMenu } from './SortMenu/SortMenu';

export const App = () => (
  <main>
    <SortMenu />
    <ItemOpener />
    <RowList />
  </main>
);
