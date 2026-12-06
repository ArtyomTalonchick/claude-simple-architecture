import { usePresenter } from './_logic/usePresenter';

export const Profile = () => {
  const { title, isLoading, onShow } = usePresenter();
  return (
    <section>
      <button disabled={isLoading} onClick={onShow}>
        Show my profile
      </button>
      <h2>{title}</h2>
    </section>
  );
};
