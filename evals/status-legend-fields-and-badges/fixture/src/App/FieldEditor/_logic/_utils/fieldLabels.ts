import type { Field } from '../../types';

export const fieldLabels = (fields: Field[]) =>
  fields.map((field) =>
    field.kind === 'text' ? `${field.name}: "${field.value}"` : `${field.name}: ${field.value.toFixed(0)}`,
  );
