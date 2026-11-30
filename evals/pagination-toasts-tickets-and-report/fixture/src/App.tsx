import { Archive } from './Archive/Archive';
import { Greeter } from './Greeter/Greeter';
import { Toaster } from './lib/ui-kit/Toaster/Toaster';
import { Report } from './Report/Report';
import { TicketBoard } from './TicketBoard/TicketBoard';

export const App = () => (
  <main>
    <Archive />
    <Greeter />
    <TicketBoard />
    <Report />
    <Toaster />
  </main>
);
