import { useEffect } from 'react';
import { useFlagsStore } from '../_stores/useFlagsStore';
import { loadFlags } from './_tasks/loadFlags';
import { saveFlag } from './saveFlag';

export const usePresenter = () => {
  const flags = useFlagsStore((state) => state.flags);
  const failed = useFlagsStore((state) => state.failed);
  useEffect(() => {
    loadFlags();
  }, []);
  return {
    switchFlags: flags.filter((flag) => flag.kind === 'switch'),
    textFlags: flags.filter((flag) => flag.kind === 'text'),
    errorText: failed ? 'The settings were not loaded' : null,
    onSave: saveFlag,
  };
};
