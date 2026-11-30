import { usePresenter } from './_logic/usePresenter';

export const RecentCalls = () => {
  const { rows } = usePresenter();
  return (
    <section>
      <h2>Recent calls</h2>
      <ul>
        {rows.map((row) => (
          <li key={row.id}>
            {row.name} <time>{row.duration}</time>
          </li>
        ))}
      </ul>
    </section>
  );
};
