import { usePresenter } from './_logic/usePresenter';

export const HomeFeed = () => {
  const { titles } = usePresenter();
  return (
    <aside>
      <h2>Latest news</h2>
      <ul>
        {titles.map((title) => (
          <li key={title}>{title}</li>
        ))}
      </ul>
    </aside>
  );
};
