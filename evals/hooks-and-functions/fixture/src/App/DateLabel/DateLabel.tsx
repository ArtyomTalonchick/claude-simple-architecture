import { usePresenter } from './_logic/usePresenter';

export const DateLabel = () => {
  const { label, refresh } = usePresenter();
  return (
    <section>
      <time>{label}</time>
      <button onClick={refresh}>Refresh</button>
    </section>
  );
};
