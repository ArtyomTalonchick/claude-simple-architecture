import { usePresenter } from './_logic/usePresenter';

export const ArticleList = () => {
  const { titles, showNews, showSport } = usePresenter();
  return (
    <section>
      <button onClick={showNews}>News</button>
      <button onClick={showSport}>Sport</button>
      <ul>
        {titles.map((title) => (
          <li key={title}>{title}</li>
        ))}
      </ul>
    </section>
  );
};
