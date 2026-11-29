import { usePresenter } from './_logic/usePresenter';

export const OpenCounter = () => {
  const { text } = usePresenter();
  return <p>{text}</p>;
};
