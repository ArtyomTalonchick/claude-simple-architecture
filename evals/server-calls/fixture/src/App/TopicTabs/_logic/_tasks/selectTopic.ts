import { getPosts } from '../../../../lib/api';
import { useTopicStore } from '../../_stores/useTopicStore';

export const selectTopic = async (topic: string) => {
  const posts = await getPosts(topic);
  document.startViewTransition(() => {
    useTopicStore.setState({ topic, posts });
  });
};
