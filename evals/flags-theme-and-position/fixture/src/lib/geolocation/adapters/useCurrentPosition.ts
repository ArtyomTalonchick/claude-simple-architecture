import { useState, useSyncExternalStore } from 'react';
import { createPositionStore } from '../core/createPositionStore';

const REFRESH_MS = 30_000;

export const useCurrentPosition = () => {
  const [store] = useState(() => createPositionStore(REFRESH_MS));
  return useSyncExternalStore(store.subscribe, store.getSnapshot);
};
