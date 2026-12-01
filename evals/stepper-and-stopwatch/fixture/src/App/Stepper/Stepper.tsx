import { usePresenter } from './_logic/usePresenter';

export const Stepper = () => {
  const { label, increase, decrease } = usePresenter();
  return (
    <section>
      <button onClick={decrease}>Less</button>
      <output>{label}</output>
      <button onClick={increase}>More</button>
    </section>
  );
};
