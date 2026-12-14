export type NumberField = { kind: 'number'; name: string; value: number };

export const numberField = (name: string): NumberField => ({ kind: 'number', name, value: 0 });
