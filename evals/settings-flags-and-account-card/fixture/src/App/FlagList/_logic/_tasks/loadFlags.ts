import { getFlags } from '../../../../lib/api';
import { useFlagsStore } from '../../_stores/useFlagsStore';

export const loadFlags = async () => {
  try {
    const flags = await getFlags();
    useFlagsStore.setState({ flags, failed: false });
  } catch {
    useFlagsStore.setState({ failed: true });
  }
};
