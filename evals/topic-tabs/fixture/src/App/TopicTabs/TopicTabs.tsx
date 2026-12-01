import { usePresenter } from './_logic/usePresenter';

export const TopicTabs = () => {
  const { topics, posts, select } = usePresenter();
  return (
    <section>
      {topics.map((topic) => (
        <button key={topic} onClick={() => select(topic)}>
          {topic}
        </button>
      ))}
      <ul>
        {posts.map((post) => (
          <li key={post}>{post}</li>
        ))}
      </ul>
    </section>
  );
};
