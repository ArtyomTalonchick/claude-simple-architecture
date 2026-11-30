import { usePresenter } from './_logic/usePresenter';

export const TodoStats = () => {
  const { label, percent } = usePresenter();
  return (
    <footer>
      <p>{label}</p>
      <progress value={percent} max={100} />
    </footer>
  );
};
