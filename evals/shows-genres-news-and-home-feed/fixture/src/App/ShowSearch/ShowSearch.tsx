import { usePresenter } from './_logic/usePresenter';

export const ShowSearch = () => {
  const { query, rows, errorText, onQueryChange, onSearch } = usePresenter();
  return (
    <section>
      <input value={query} onChange={(event) => onQueryChange(event.target.value)} />
      <button onClick={onSearch}>Search</button>
      {errorText && <p>{errorText}</p>}
      <ul>
        {rows.map((row) => (
          <li key={row.id}>{row.text}</li>
        ))}
      </ul>
    </section>
  );
};
