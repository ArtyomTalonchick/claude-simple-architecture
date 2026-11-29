import { usePresenter } from './_logic/usePresenter';

export const Spoiler = () => {
  const { isOpen, label, toggle } = usePresenter();
  return (
    <section>
      <button onClick={toggle}>{label}</button>
      {isOpen && <p>The butler did it.</p>}
    </section>
  );
};
