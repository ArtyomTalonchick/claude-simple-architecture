import { useHasUnread } from '../../_stores/useMessagesStore';

export const usePresenter = () => {
  const hasUnread = useHasUnread();
  return { label: hasUnread ? 'New messages' : 'No new messages' };
};
