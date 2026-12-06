import type { NewBadge } from './newBadge';

export type SaleBadge = { kind: 'sale'; text: string; percent: number };

export type Badge = NewBadge | SaleBadge;

export const saleBadge = (percent: number): SaleBadge => ({ kind: 'sale', text: `-${percent}%`, percent });
