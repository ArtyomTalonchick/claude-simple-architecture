import { GenreList } from './GenreList/GenreList';
import { HomeFeed } from './HomeFeed/HomeFeed';
import { NewsPage } from './NewsPage/NewsPage';
import { ShowSearch } from './ShowSearch/ShowSearch';

export const App = () => (
  <main>
    <HomeFeed />
    <GenreList />
    <ShowSearch />
    <NewsPage />
  </main>
);
