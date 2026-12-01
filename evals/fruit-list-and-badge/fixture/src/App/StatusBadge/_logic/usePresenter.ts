export type BadgeTone = 'info' | 'warning';

export type StatusBadgeProps = { tone?: BadgeTone; label: string };

export const usePresenter = ({ tone, label }: StatusBadgeProps) => ({ tone: tone ?? 'info', label });
