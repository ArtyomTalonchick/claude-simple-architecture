import { usePresenter } from './_logic/usePresenter';

export const Catalog = () => {
  const { shows, isCompact } = usePresenter();
  return (
    <ul className={isCompact ? 'cards cards-compact' : 'cards'}>
      {shows.map((show) => (
        <li key={show}>{show}</li>
      ))}
    </ul>
  );
};
