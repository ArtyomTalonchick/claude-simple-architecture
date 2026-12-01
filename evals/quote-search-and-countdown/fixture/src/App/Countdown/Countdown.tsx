import { usePresenter } from './_logic/usePresenter';

export const Countdown = () => {
  const { label } = usePresenter();
  return <output>{label}</output>;
};
