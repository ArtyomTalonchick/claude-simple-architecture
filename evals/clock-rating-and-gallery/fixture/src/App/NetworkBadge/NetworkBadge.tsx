import { usePresenter } from './_logic/usePresenter';

export const NetworkBadge = () => {
  const { label, isOpen, close } = usePresenter();
  if (!isOpen) return null;
  return (
    <span>
      {label}
      <button onClick={close}>Hide</button>
    </span>
  );
};
