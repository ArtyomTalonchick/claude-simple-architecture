import { usePresenter } from './_logic/usePresenter';

export const Counter = () => {
  const { label, increment } = usePresenter();
  return <button onClick={increment}>{label}</button>;
};
