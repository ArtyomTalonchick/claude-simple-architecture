import { usePresenter } from './_logic/usePresenter';

export const Today = () => {
  const { weekday } = usePresenter();
  return <p>{weekday}</p>;
};
