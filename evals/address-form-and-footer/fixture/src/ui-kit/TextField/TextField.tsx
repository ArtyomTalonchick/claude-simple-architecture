import type { ChangeEvent } from 'react';

export type TextFieldProps = {
  label: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

export const TextField = ({ label, value, onChange }: TextFieldProps) => (
  <label>
    {label}
    <input value={value} onChange={onChange} />
  </label>
);
