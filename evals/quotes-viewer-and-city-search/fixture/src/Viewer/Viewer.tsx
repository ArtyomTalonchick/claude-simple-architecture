import { usePresenter } from './_logic/usePresenter';

export const Viewer = () => {
  const { widthLabel, expand } = usePresenter();
  return (
    <section>
      <output>{widthLabel}</output>
      <button onClick={expand}>Full screen</button>
    </section>
  );
};
