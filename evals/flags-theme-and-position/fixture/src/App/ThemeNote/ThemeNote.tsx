import { usePresenter } from './_logic/usePresenter';

export const ThemeNote = () => {
  const { text } = usePresenter();
  return <p>{text}</p>;
};
