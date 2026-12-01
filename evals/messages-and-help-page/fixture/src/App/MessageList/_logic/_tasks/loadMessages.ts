import { getMessages } from '../../../../lib/api';
import { useMessagesStore } from '../../../_stores/useMessagesStore';

export const loadMessages = async (folder: string) => {
  const isCurrent = () => useMessagesStore.getState().folder === folder;
  useMessagesStore.setState({ folder });
  const messages = await getMessages(folder);
  if (isCurrent()) useMessagesStore.setState({ messages });
};
