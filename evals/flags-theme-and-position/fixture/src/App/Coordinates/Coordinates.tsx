import { usePresenter } from './_logic/usePresenter';

export const Coordinates = () => {
  const { text } = usePresenter();
  return <p>{text}</p>;
};
