import { usePresenter } from './_logic/usePresenter';

export const Inbox = () => {
  const { Content, clear } = usePresenter();
  return (
    <section>
      <Content />
      <button onClick={clear}>Clear</button>
    </section>
  );
};
