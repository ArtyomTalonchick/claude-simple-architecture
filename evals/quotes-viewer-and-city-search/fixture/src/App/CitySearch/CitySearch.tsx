import { usePresenter } from './_logic/usePresenter';

export const CitySearch = () => {
  const { query, cities, changeQuery } = usePresenter();
  return (
    <section>
      <input value={query} onChange={changeQuery} />
      <ul>
        {cities.map((city) => (
          <li key={city}>{city}</li>
        ))}
      </ul>
    </section>
  );
};
