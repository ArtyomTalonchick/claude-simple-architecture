import { usePresenter } from './_logic/usePresenter';

export const NetworkBadge = () => {
  const { label } = usePresenter();
  return <span>{label}</span>;
};
