import { usePresenter } from './_logic/usePresenter';

export const Headlines = () => {
  const { headlines, refresh } = usePresenter();
  return (
    <section>
      <button onClick={refresh}>Refresh</button>
      <ul>
        {headlines.map((headline) => (
          <li key={headline}>{headline}</li>
        ))}
      </ul>
    </section>
  );
};
