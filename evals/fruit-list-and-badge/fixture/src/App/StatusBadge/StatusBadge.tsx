import type { CSSProperties } from 'react';
import { usePresenter, type BadgeTone, type StatusBadgeProps } from './_logic/usePresenter';

export type { BadgeTone, StatusBadgeProps } from './_logic/usePresenter';

const TONE_STYLES = {
  info: { color: 'navy' },
  warning: { color: 'darkorange' },
} satisfies Record<BadgeTone, CSSProperties>;

export const StatusBadge = (props: StatusBadgeProps) => {
  const { tone, label } = usePresenter(props);
  return <span style={TONE_STYLES[tone]}>{label}</span>;
};
