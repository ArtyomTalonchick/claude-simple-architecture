import { usePresenter, type UserBadgeProps } from './_logic/usePresenter';

export type { UserBadgeProps } from './_logic/usePresenter';

export const UserBadge = (props: UserBadgeProps) => {
  const { name, role } = usePresenter(props);
  return (
    <p>
      <strong>{name}</strong>
      <span>{role}</span>
    </p>
  );
};
