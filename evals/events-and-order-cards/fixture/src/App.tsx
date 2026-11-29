import { EventList } from './EventList/EventList';
import { Faq } from './Faq/Faq';
import { Orders } from './Orders/Orders';
import { PriceTag } from './PriceTag/PriceTag';
import { Today } from './Today/Today';

export const App = () => (
  <main>
    <Today />
    <PriceTag />
    <EventList />
    <Orders />
    <Faq />
  </main>
);
