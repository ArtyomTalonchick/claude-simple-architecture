import { EmptyNotice } from './EmptyNotice/EmptyNotice';
import { FruitList } from './FruitList/FruitList';
import { StatusBadge } from './StatusBadge/StatusBadge';

export const App = () => (
  <main>
    <StatusBadge label="New" />
    <StatusBadge tone="warning" label="Late" />
    <FruitList />
    <EmptyNotice />
  </main>
);
