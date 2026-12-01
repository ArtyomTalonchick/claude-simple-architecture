import { useSyncExternalStore } from 'react';
import { onNetworkChange } from '../core/onNetworkChange';
import { readIsOnline } from '../core/readIsOnline';

export const useIsOnline = () => useSyncExternalStore(onNetworkChange, readIsOnline);
