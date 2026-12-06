import { useEffect } from 'react';
import { useHashParam } from '../../../lib/address';
import { useAdminStore } from '../_stores/useAdminStore';
import { checkAdminToken } from './_tasks/checkAdminToken';

export const usePresenter = () => {
  const token = useHashParam('token');
  const isAdmin = useAdminStore((state) => state.isAdmin);
  useEffect(() => {
    checkAdminToken(token);
  }, [token]);
  return { text: isAdmin ? 'Admin tools are on' : 'Open the admin link to turn on admin tools' };
};
