import { getAccount } from '../../../../lib/api';
import { useAccountStore } from '../../_stores/useAccountStore';

export const loadAccount = async () => {
  const account = await getAccount();
  useAccountStore.setState({ account });
};
