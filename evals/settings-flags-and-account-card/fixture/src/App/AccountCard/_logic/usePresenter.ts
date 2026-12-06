import { useEffect } from 'react';
import { useAccountStore } from '../_stores/useAccountStore';
import { loadAccount } from './_tasks/loadAccount';

export const usePresenter = () => {
  const account = useAccountStore((state) => state.account);
  useEffect(() => {
    loadAccount();
  }, []);
  return {
    name: account?.name ?? '',
    email: account?.email ?? '',
    onRefresh: () => loadAccount(),
  };
};
