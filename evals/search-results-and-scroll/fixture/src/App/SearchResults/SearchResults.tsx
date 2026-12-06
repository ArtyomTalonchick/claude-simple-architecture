import { usePresenter } from './_logic/usePresenter';

export const SearchResults = () => {
  const { listRef, listLabel, results, showNext } = usePresenter();
  return (
    <section>
      <ol ref={listRef} aria-label={listLabel}>
        {results.map((result) => (
          <li key={result}>{result}</li>
        ))}
      </ol>
      <button onClick={showNext}>Next page</button>
    </section>
  );
};
