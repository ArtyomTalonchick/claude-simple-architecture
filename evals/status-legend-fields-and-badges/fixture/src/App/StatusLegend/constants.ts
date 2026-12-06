export const STATUS_COLORS = { open: 'green', blocked: 'red', closed: 'grey' } as const;

export type StatusName = keyof typeof STATUS_COLORS;
