export type TextField = { kind: 'text'; name: string; value: string };

export const textField = (name: string): TextField => ({ kind: 'text', name, value: '' });
