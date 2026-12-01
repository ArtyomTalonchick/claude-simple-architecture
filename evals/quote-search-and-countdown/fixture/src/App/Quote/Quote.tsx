import { usePresenter } from './_logic/usePresenter';

export const Quote = () => {
  const { text, refresh } = usePresenter();
  return (
    <section>
      <blockquote>{text}</blockquote>
      <button onClick={refresh}>Another quote</button>
    </section>
  );
};
