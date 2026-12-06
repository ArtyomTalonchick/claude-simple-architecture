import { usePresenter } from './_logic/usePresenter';

export const BetaBanner = () => {
  const { isShown, text } = usePresenter();
  if (!isShown) return null;
  return <aside>{text}</aside>;
};
