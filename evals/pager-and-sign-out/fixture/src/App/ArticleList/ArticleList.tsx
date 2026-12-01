import { usePresenter } from './_logic/usePresenter';

export const ArticleList = () => {
  const { titles, isLoading } = usePresenter();
  return (
    <section>
      {isLoading && <p>Loading</p>}
      <ul>
        {titles.map((title) => (
          <li key={title}>{title}</li>
        ))}
      </ul>
    </section>
  );
};
