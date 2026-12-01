import { usePresenter } from './_logic/usePresenter';

export const Newsletter = () => {
  const { email, isSubscribed, changeEmail, subscribe } = usePresenter();
  return (
    <section>
      <input type="email" value={email} onChange={changeEmail} />
      <button onClick={subscribe}>Subscribe</button>
      {isSubscribed && <p>Subscribed</p>}
    </section>
  );
};
