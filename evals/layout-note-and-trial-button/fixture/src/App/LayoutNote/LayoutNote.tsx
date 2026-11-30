import { usePresenter } from './_logic/usePresenter';

export const LayoutNote = () => {
  const { text } = usePresenter();
  return <p>{text}</p>;
};
