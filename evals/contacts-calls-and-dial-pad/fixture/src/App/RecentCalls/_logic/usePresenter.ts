import { useEffect } from 'react';
import { useCallsStore } from '../../_stores/useCallsStore';
import { loadCalls } from './_tasks/loadCalls';
import { formatDuration } from './_utils/formatDuration';

export const usePresenter = () => {
  const calls = useCallsStore((state) => state.calls);
  useEffect(() => {
    loadCalls();
  }, []);
  const rows = calls.map((call) => ({ id: call.id, name: call.name, duration: formatDuration(call.seconds) }));
  return { rows };
};
