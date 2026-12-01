import { getCalls } from '../../../../lib/api';
import { useCallsStore } from '../../../_stores/useCallsStore';

export const loadCalls = async () => {
  const calls = await getCalls();
  useCallsStore.setState({ calls });
};
