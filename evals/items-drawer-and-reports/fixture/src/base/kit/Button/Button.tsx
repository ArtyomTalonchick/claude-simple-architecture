export type ButtonProps = { label: string; isDisabled?: boolean; onClick: () => void };

export const Button = ({ label, isDisabled, onClick }: ButtonProps) => (
  <button type="button" disabled={isDisabled} onClick={onClick}>
    {label}
  </button>
);
