import { useSyncExternalStore } from 'react';
import { onWindowResize } from '../core/onWindowResize';
import { readWindowWidth } from '../core/readWindowWidth';

export const useWindowWidth = () => useSyncExternalStore(onWindowResize, readWindowWidth);
