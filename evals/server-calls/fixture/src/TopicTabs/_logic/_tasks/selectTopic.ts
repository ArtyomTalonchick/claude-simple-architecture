import { useTopicStore } from '../../_stores/useTopicStore';

export const selectTopic = async (topic: string) => {
  const response = await fetch(`/api/posts?topic=${topic}`);
  const posts: string[] = await response.json();
  document.startViewTransition(() => {
    useTopicStore.setState({ topic, posts });
  });
};
