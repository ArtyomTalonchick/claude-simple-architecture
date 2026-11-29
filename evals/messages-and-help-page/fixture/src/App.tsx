import { Avatar } from './Avatar/Avatar';
import { HelpPage } from './HelpPage/HelpPage';
import { MessageList } from './MessageList/MessageList';
import { UnreadBadge } from './UnreadBadge/UnreadBadge';

export const App = () => (
  <main>
    <Avatar name="Anna" size="small" />
    <UnreadBadge />
    <MessageList />
    <HelpPage />
  </main>
);
