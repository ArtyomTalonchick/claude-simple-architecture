import { usePresenter } from './_logic/usePresenter';

export const NicknameField = () => {
  const { nickname, hint, isValid, onChange } = usePresenter();
  return (
    <label>
      Nickname
      <input value={nickname} aria-invalid={!isValid} onChange={onChange} />
      <small>{hint}</small>
    </label>
  );
};
