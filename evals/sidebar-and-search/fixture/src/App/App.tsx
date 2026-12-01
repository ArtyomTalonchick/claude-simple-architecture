import { Headlines } from './Headlines/Headlines';
import { SearchPage } from './SearchPage/SearchPage';
import { Sidebar } from './Sidebar/Sidebar';

export const App = () => (
  <main>
    <Sidebar />
    <Headlines />
    <SearchPage />
  </main>
);
