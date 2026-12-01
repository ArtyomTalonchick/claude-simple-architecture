import { Headlines } from './Headlines/Headlines';
import { SearchPage } from './SearchPage/SearchPage';
import { ThemeSwitch } from './ThemeSwitch/ThemeSwitch';

export const App = () => (
  <main>
    <ThemeSwitch />
    <Headlines />
    <SearchPage />
  </main>
);
