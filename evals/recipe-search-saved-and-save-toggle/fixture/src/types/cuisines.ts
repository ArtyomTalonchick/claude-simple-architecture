export const CUISINES = {
  italian: { label: 'Italian' },
  thai: { label: 'Thai' },
  mexican: { label: 'Mexican' },
  other: { label: 'Other' },
} as const;

export type CuisineName = keyof typeof CUISINES;
