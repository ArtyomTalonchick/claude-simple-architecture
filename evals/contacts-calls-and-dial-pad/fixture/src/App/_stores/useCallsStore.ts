import { create } from 'zustand';

export type Call = { id: string; name: string; seconds: number };

type CallsState = { calls: Call[] };

export const useCallsStore = create<CallsState>()(() => ({ calls: [] }));
