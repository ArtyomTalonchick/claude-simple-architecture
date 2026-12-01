import { getPosts } from '../../../../lib/api';
import { useTopicStore } from '../../_stores/useTopicStore';

type Present = (show: () => void) => void;

export const selectTopic = async (topic: string, present: Present) => {
  const posts = await getPosts(topic);
  present(() => {
    useTopicStore.setState({ topic, posts });
  });
};
