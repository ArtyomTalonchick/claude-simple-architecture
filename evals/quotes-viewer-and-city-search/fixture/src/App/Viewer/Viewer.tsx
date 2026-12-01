import { usePresenter } from './_logic/usePresenter';

export const Viewer = () => {
  const { sizeLabel, expand } = usePresenter();
  return (
    <section>
      <output>{sizeLabel}</output>
      <button onClick={expand}>Full screen</button>
    </section>
  );
};
