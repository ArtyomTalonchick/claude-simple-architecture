import { Countdown } from './Countdown/Countdown';
import { Nickname } from './Nickname/Nickname';
import { Quote } from './Quote/Quote';
import { SearchBar } from './SearchBar/SearchBar';

export const App = () => (
  <main>
    <SearchBar />
    <Quote />
    <Nickname />
    <Countdown />
  </main>
);
