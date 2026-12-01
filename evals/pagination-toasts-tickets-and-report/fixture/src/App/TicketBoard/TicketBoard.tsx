import { usePresenter } from './_logic/usePresenter';

export const TicketBoard = () => {
  const { text, rows, showGroup, changeText } = usePresenter();
  return (
    <section>
      <button onClick={() => showGroup('all')}>All</button>
      <button onClick={() => showGroup('open')}>Open</button>
      <input value={text} onChange={changeText} />
      <ul>
        {rows.map((row) => (
          <li key={row.id}>{row.title}</li>
        ))}
      </ul>
    </section>
  );
};
