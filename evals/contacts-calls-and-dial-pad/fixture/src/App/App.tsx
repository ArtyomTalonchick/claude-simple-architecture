import { ContactList } from './ContactList/ContactList';
import { DialPad } from './DialPad/DialPad';
import { RecentCalls } from './RecentCalls/RecentCalls';

export const App = () => (
  <main>
    <DialPad />
    <ContactList />
    <RecentCalls />
  </main>
);
