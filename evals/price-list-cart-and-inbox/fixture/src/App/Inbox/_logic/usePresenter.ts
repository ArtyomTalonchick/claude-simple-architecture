import { useState } from 'react';
import { InboxEmpty } from '../InboxEmpty/InboxEmpty';
import { InboxMessages } from '../InboxMessages/InboxMessages';

export const usePresenter = () => {
  const [isCleared, setIsCleared] = useState(false);
  const clear = () => setIsCleared(true);
  return { Content: isCleared ? InboxEmpty : InboxMessages, clear };
};
