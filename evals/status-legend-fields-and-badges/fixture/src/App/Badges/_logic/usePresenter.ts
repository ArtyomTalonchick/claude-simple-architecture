import { newBadge } from './newBadge';
import { saleBadge, type Badge } from './saleBadge';

export const usePresenter = () => {
  const badges: Badge[] = [newBadge(), saleBadge(20)];
  return { texts: badges.map((badge) => (badge.kind === 'sale' ? `${badge.text} off` : badge.text)) };
};
