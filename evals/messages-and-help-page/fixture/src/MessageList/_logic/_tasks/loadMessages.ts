import { useMessagesStore, type Message } from '../../../_stores/useMessagesStore';

export const loadMessages = async (folder: string) => {
  const isCurrent = () => useMessagesStore.getState().folder === folder;
  useMessagesStore.setState({ folder });
  const response = await fetch(`/api/messages?folder=${folder}`);
  const messages: Message[] = await response.json();
  if (isCurrent()) useMessagesStore.setState({ messages });
};
