import { usePresenter } from './_logic/usePresenter';

export const Counter = () => {
  const { label, onIncrement, onReset } = usePresenter();
  return (
    <section>
      <p>{label}</p>
      <button onClick={onIncrement}>Add one</button>
      <button onClick={onReset}>Start again</button>
    </section>
  );
};
