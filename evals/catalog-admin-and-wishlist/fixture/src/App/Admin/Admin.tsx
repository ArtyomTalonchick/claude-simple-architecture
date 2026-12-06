import { usePresenter } from './_logic/usePresenter';

export const Admin = () => {
  const { text } = usePresenter();
  return <p>{text}</p>;
};
