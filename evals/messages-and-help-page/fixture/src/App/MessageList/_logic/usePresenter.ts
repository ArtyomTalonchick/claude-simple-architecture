import { useEffect } from 'react';
import { useHasUnread, useMessagesStore } from '../../_stores/useMessagesStore';
import { loadMessages } from './_tasks/loadMessages';

const FOLDERS = ['inbox', 'archive'];

export const usePresenter = () => {
  const messages = useMessagesStore((state) => state.messages);
  const hasUnread = useHasUnread();
  useEffect(() => {
    loadMessages('inbox');
  }, []);
  return { folders: FOLDERS, messages, hasUnread, open: loadMessages };
};
