import { usePresenter, type SaveToggleProps } from './_logic/usePresenter';

export type { SaveToggleProps, SaveTogglePlace } from './_logic/usePresenter';

export const SaveToggle = (props: SaveToggleProps) => {
  const { icon, label, text, isConfirming, onClick, onCancel } = usePresenter(props);
  return (
    <span>
      <button type="button" aria-label={label} onClick={onClick}>
        {icon}
        {text}
      </button>
      {isConfirming && (
        <span role="alertdialog">
          Remove from saved?
          <button type="button" onClick={onClick}>Remove</button>
          <button type="button" onClick={onCancel}>Keep</button>
        </span>
      )}
    </span>
  );
};
