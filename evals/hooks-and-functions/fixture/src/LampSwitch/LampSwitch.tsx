import { usePresenter } from './_logic/usePresenter';

export const LampSwitch = () => {
  const { label, flip } = usePresenter();
  return (
    <section>
      <output>{label}</output>
      <button onClick={flip}>Flip</button>
    </section>
  );
};
