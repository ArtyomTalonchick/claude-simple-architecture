import { usePresenter } from './_logic/usePresenter';

export const ZoomControl = () => {
  const { label, zoomOut, zoomIn } = usePresenter();
  return (
    <section>
      <button onClick={zoomOut}>Zoom out</button>
      <span>{label}</span>
      <button onClick={zoomIn}>Zoom in</button>
    </section>
  );
};
