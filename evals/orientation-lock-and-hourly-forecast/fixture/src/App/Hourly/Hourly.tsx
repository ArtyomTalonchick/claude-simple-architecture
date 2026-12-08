import { usePresenter } from './_logic/usePresenter';

export const Hourly = () => {
  const { rows } = usePresenter();
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.time}>{row.text}</li>
      ))}
    </ul>
  );
};
