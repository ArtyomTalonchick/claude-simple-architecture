import { usePresenter } from './_logic/usePresenter';

export const SignInPage = () => {
  const { name, isSending, onNameChange, onSubmit } = usePresenter();
  return (
    <form onSubmit={onSubmit}>
      <input value={name} onChange={onNameChange} />
      <button type="submit" disabled={isSending}>
        Sign in
      </button>
    </form>
  );
};
