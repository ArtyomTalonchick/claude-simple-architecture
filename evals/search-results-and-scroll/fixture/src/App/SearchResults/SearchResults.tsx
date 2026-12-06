import { usePresenter } from './_logic/usePresenter';

export const SearchResults = () => {
  const { listRef, results, page, showNext } = usePresenter();
  return (
    <section>
      <ol ref={listRef} aria-label={`Results, page ${page}`}>
        {results.map((result) => (
          <li key={result}>{result}</li>
        ))}
      </ol>
      <button onClick={showNext}>Next page</button>
    </section>
  );
};
