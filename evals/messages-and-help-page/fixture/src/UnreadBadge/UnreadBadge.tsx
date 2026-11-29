import { usePresenter } from './_logic/usePresenter';

export const UnreadBadge = () => {
  const { label } = usePresenter();
  return <span>{label}</span>;
};
