import { usePresenter } from './_logic/usePresenter';

export const Stopwatch = () => {
  const { time } = usePresenter();
  return <time>{time}</time>;
};
