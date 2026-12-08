import { usePresenter } from './_logic/usePresenter';

export const ReportList = () => {
  const { rows } = usePresenter();
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>
          {row.date}: {row.share}
        </li>
      ))}
    </ul>
  );
};
