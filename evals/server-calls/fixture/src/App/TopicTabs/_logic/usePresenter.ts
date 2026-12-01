import { useTopicStore } from '../_stores/useTopicStore';
import { selectTopic } from './_tasks/selectTopic';

const TOPICS = ['news', 'sport', 'music'];

export const usePresenter = () => {
  const posts = useTopicStore((state) => state.posts);
  return { topics: TOPICS, posts, select: selectTopic };
};
