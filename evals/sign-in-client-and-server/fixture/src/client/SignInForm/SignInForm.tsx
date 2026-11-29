import { usePresenter } from './_logic/usePresenter';

export const SignInForm = () => {
  const { email, password, error, onEmailChange, onPasswordChange, onSubmit } = usePresenter();
  return (
    <form onSubmit={onSubmit}>
      <input type="email" value={email} onChange={onEmailChange} />
      <input type="password" value={password} onChange={onPasswordChange} />
      <button type="submit">Sign in</button>
      <p role="alert">{error}</p>
    </form>
  );
};
