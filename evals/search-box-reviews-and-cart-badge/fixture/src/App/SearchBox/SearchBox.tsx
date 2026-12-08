import { usePresenter } from './_logic/usePresenter';

export const SearchBox = () => {
  const { query, changeQuery, results } = usePresenter();
  return (
    <section>
      <input value={query} onChange={changeQuery} />
      <ul>
        {results.map((result) => (
          <li key={result.key}>
            {result.before}
            <mark>{result.match}</mark>
            {result.after}
          </li>
        ))}
      </ul>
    </section>
  );
};
