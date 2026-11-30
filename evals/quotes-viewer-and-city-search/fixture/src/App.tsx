import { CitySearch } from './CitySearch/CitySearch';
import { Quotes } from './Quotes/Quotes';
import { Viewer } from './Viewer/Viewer';

export const App = () => (
  <main>
    <Quotes />
    <Viewer />
    <CitySearch />
  </main>
);
