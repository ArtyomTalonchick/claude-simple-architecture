import { deleteSession } from '../../../../lib/api';

export const signOut = async () => {
  await deleteSession();
  window.location.assign('/login');
};
