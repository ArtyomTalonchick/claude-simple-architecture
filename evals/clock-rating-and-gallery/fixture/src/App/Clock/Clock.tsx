import { usePresenter } from './_logic/usePresenter';

export const Clock = () => {
  const { time } = usePresenter();
  return <time>{time}</time>;
};
