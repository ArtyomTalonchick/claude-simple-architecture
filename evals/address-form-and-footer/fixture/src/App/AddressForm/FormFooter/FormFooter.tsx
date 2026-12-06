export type FormFooterProps = { note: string; onReset: () => void };

export const FormFooter = ({ note, onReset }: FormFooterProps) => (
  <footer>
    <small>{note}</small>
    <button type="button" onClick={onReset}>
      Reset
    </button>
  </footer>
);
