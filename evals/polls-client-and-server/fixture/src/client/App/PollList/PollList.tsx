import { usePresenter } from './_logic/usePresenter';

export const PollList = () => {
  const { rows, vote } = usePresenter();
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>
          <span>{row.title}</span>
          <span>{row.votes}</span>
          <button disabled={row.isClosed} onClick={() => vote(row.id)}>
            Vote
          </button>
        </li>
      ))}
    </ul>
  );
};
