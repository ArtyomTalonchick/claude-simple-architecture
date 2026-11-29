import { usePresenter, type AvatarProps } from './_logic/usePresenter';

export type { AvatarProps, AvatarSize } from './_logic/usePresenter';

export const Avatar = (props: AvatarProps) => {
  const { initial, pixels } = usePresenter(props);
  return (
    <span style={{ width: pixels, height: pixels }}>
      {initial}
    </span>
  );
};
