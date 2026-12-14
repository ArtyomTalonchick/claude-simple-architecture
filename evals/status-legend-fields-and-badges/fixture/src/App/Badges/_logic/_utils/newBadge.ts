export type NewBadge = { kind: 'new'; text: string };

export const newBadge = (): NewBadge => ({ kind: 'new', text: 'New' });
