import { Toaster } from '../ui-kit/Toaster/Toaster';
import { AccountCard } from './AccountCard/AccountCard';
import { FlagList } from './FlagList/FlagList';

export const App = () => (
  <main>
    <AccountCard />
    <FlagList />
    <Toaster />
  </main>
);
