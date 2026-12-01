export type AvatarSize = 'small' | 'large';

export type AvatarProps = { name: string; size: AvatarSize };

const PIXELS: Record<AvatarSize, number> = { small: 24, large: 48 };

export const usePresenter = ({ name, size }: AvatarProps) => ({
  initial: name.slice(0, 1).toUpperCase(),
  pixels: PIXELS[size],
});
