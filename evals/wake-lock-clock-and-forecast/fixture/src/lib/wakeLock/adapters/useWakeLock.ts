import { useEffect } from 'react';
import { keepScreenOn } from '../core/keepScreenOn';

export const useWakeLock = () => {
  useEffect(() => keepScreenOn(), []);
};
