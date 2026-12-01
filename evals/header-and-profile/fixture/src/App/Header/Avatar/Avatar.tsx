import { usePresenter, type AvatarProps } from './_logic/usePresenter';

export type { AvatarProps } from './_logic/usePresenter';

export const Avatar = (props: AvatarProps) => {
  const { initial } = usePresenter(props);
  return <span>{initial}</span>;
};
