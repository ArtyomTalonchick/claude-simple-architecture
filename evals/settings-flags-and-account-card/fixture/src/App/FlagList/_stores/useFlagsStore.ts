import { create } from 'zustand';
import type { Flag } from '../../../types/flag';

type FlagsState = { flags: Flag[]; failed: boolean };

export const useFlagsStore = create<FlagsState>()(() => ({ flags: [], failed: false }));
