type ToolbarButtonProps = { label: string };

const ToolbarButton = ({ label }: ToolbarButtonProps) => <button type="button">{label}</button>;

export const Toolbar = () => (
  <nav>
    <ToolbarButton label="Bold" />
    <ToolbarButton label="Italic" />
    <ToolbarButton label="Underline" />
  </nav>
);
