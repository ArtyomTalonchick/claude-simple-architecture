import { useCallsStore, type Call } from '../../../_stores/useCallsStore';

export const loadCalls = async () => {
  const response = await fetch('/api/calls');
  const calls: Call[] = await response.json();
  useCallsStore.setState({ calls });
};
