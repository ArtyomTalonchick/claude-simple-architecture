export type UserBadgeProps = { name: string; role: string };

export const usePresenter = ({ name, role }: UserBadgeProps) => ({ name, role });
