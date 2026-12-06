import { postAdminToken } from '../../../../lib/api';
import { useAdminStore } from '../../_stores/useAdminStore';

export const checkAdminToken = async (token: string) => {
  if (token === '') {
    useAdminStore.setState({ isAdmin: false });
    return;
  }
  const isAdmin = await postAdminToken(token);
  useAdminStore.setState({ isAdmin });
};
