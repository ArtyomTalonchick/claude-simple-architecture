import { AccountHeader } from './AccountHeader/AccountHeader';
import { usePresenter } from './_logic/usePresenter';

export const AccountCard = () => {
  const { name, email, onRefresh } = usePresenter();
  return (
    <article>
      <AccountHeader onRefresh={onRefresh} />
      <p>{name}</p>
      <p>{email}</p>
    </article>
  );
};
