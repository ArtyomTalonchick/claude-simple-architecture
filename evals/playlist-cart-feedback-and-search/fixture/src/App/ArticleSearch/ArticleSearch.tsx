import { usePresenter } from './_logic/usePresenter';

export const ArticleSearch = () => {
  const { query, titles, changeQuery } = usePresenter();
  return (
    <section>
      <input type="search" value={query} onChange={changeQuery} />
      <ul>
        {titles.map((title) => (
          <li key={title}>{title}</li>
        ))}
      </ul>
    </section>
  );
};
