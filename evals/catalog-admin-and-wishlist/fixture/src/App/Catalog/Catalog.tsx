import { usePresenter } from './_logic/usePresenter';

export const Catalog = () => {
  const { shows, listClassName } = usePresenter();
  return (
    <ul className={listClassName}>
      {shows.map((show) => (
        <li key={show}>{show}</li>
      ))}
    </ul>
  );
};
