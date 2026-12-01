import { usePresenter } from './_logic/usePresenter';

export const SignOutButton = () => {
  const { isLoading, onClick } = usePresenter();
  return (
    <button disabled={isLoading} onClick={onClick}>
      Sign out
    </button>
  );
};
