export type AvatarProps = { name: string };

export const usePresenter = ({ name }: AvatarProps) => ({ initial: name.slice(0, 1).toUpperCase() });
