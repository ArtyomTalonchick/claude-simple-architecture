import { usePresenter } from './_logic/usePresenter';

export const SelectionNote = () => {
  const { text } = usePresenter();
  return <p>{text}</p>;
};
