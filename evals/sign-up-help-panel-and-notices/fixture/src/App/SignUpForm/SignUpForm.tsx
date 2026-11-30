import { usePresenter } from './_logic/usePresenter';

export const SignUpForm = () => {
  const { email, password, passwordHint, canSubmit, onEmailChange, onPasswordChange } = usePresenter();
  return (
    <form>
      <label>
        Email
        <input type="email" value={email} onChange={onEmailChange} />
      </label>
      <label>
        Password
        <input type="password" value={password} onChange={onPasswordChange} />
        <small>{passwordHint}</small>
      </label>
      <button disabled={!canSubmit}>Sign up</button>
    </form>
  );
};
