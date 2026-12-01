import { Clock } from './Clock/Clock';
import { Gallery } from './Gallery/Gallery';
import { NetworkBadge } from './NetworkBadge/NetworkBadge';
import { Rating } from './Rating/Rating';
import { TagList } from './TagList/TagList';

export const App = () => (
  <main>
    <Clock />
    <NetworkBadge />
    <Rating />
    <TagList />
    <Gallery />
  </main>
);
