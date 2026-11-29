import { useTopicStore } from '../_stores/useTopicStore';
import { selectTopic } from './_tasks/selectTopic';
import { withTransition } from './withTransition';

const TOPICS = ['news', 'sport', 'music'];

export const usePresenter = () => {
  const posts = useTopicStore((state) => state.posts);
  const select = (topic: string) => selectTopic(topic, withTransition);
  return { topics: TOPICS, posts, select };
};
