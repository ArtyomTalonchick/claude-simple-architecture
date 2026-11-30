import { usePresenter } from './_logic/usePresenter';

export const ContactList = () => {
  const { query, rows, changeQuery } = usePresenter();
  return (
    <section>
      <input type="search" value={query} onChange={changeQuery} />
      <ul>
        {rows.map((row) => (
          <li key={row.id}>
            {row.name} <span>{row.phone}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};
