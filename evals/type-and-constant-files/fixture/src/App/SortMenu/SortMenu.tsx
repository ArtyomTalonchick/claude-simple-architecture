import { usePresenter } from './_logic/usePresenter';

export const SortMenu = () => {
  const { names, sortByName, sortByLength } = usePresenter();
  return (
    <section>
      <button onClick={sortByName}>By name</button>
      <button onClick={sortByLength}>By length</button>
      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
};
