import { usePresenter } from './_logic/usePresenter';

export const TextSizeControl = () => {
  const { label, decrease, increase } = usePresenter();
  return (
    <section>
      <button onClick={decrease}>Smaller</button>
      <span>{label}</span>
      <button onClick={increase}>Larger</button>
    </section>
  );
};
