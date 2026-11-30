import { usePresenter } from './_logic/usePresenter';

export const NoticeCount = () => {
  const { label } = usePresenter();
  return <small>{label}</small>;
};
