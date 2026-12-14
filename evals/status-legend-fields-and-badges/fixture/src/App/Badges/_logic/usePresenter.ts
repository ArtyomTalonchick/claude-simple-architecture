import { newBadge } from './_utils/newBadge';
import { saleBadge, type Badge } from './_utils/saleBadge';

export const usePresenter = () => {
  const badges: Badge[] = [newBadge(), saleBadge(20)];
  return { texts: badges.map((badge) => (badge.kind === 'sale' ? `${badge.text} off` : badge.text)) };
};
