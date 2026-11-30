import { usePresenter } from './_logic/usePresenter';

export const TodoList = () => {
  const { filterLabel, rows, toggleFilter, toggle } = usePresenter();
  return (
    <section>
      <button onClick={toggleFilter}>{filterLabel}</button>
      <ul>
        {rows.map((row) => (
          <li key={row.id}>
            <label>
              <input type="checkbox" checked={row.isDone} onChange={() => toggle(row.id)} />
              {row.title}
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
};
