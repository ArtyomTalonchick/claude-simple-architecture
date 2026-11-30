import { usePresenter } from './_logic/usePresenter';

export const NameField = () => {
  const { name, preview, onChange } = usePresenter();
  return (
    <label>
      Name
      <input value={name} onChange={onChange} />
      <small>{preview}</small>
    </label>
  );
};
