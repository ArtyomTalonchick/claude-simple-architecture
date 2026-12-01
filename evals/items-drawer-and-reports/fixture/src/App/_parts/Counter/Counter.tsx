export type CounterProps = { label: string; value: string };

export const Counter = ({ label, value }: CounterProps) => (
  <p>
    <span>{label}</span>
    <strong>{value}</strong>
  </p>
);
