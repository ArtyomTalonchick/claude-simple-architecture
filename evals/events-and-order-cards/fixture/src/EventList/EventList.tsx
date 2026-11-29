import { EmptyState } from '../lib/ui-kit/EmptyState/EmptyState';
import { usePresenter } from './_logic/usePresenter';

export const EventList = () => {
  const { rows, clear } = usePresenter();
  return (
    <section>
      <button onClick={clear}>Clear the events</button>
      {rows ? (
        <ul>
          {rows.map((row) => (
            <li key={row.id}>{row.text}</li>
          ))}
        </ul>
      ) : (
        <EmptyState />
      )}
    </section>
  );
};
