import { useTopicStore } from '../../_stores/useTopicStore';

type Present = (show: () => void) => void;

export const selectTopic = async (topic: string, present: Present) => {
  const response = await fetch(`/api/posts?topic=${topic}`);
  const posts: string[] = await response.json();
  present(() => {
    useTopicStore.setState({ topic, posts });
  });
};
